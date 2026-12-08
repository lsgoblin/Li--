> 原文：[https://labuladong.online/zh/ai-coding/coding-agent/monitor/](https://labuladong.online/zh/ai-coding/coding-agent/monitor/)

# 让 Agent 监听外部事件

[让 Agent 在后台运行命令](https://labuladong.online/zh/ai-coding/coding-agent/background/) 实现的是一次性通知：job 结束后推一条 `<task-notification>`。「跑完告诉我一声」的任务很适合这套机制，[sub agent](https://labuladong.online/zh/ai-coding/coding-agent/subagent/) 也复用了这条通知通道。

但有一类需求它实现不了，比如用户要求 agent：帮我盯着日志，一出现 ERROR 就告诉我。

对应的命令是 `tail -n 0 -F app.log | grep ERROR`，这条命令永远不会结束。挂成后台任务的话，完成通知遥遥无期，模型一条消息也收不到。

问题出在通知的次数上：你要的不是「命令结束时通知一次」，而是「每出现一次符合条件的输出，就通知一次」。

Claude Code 的 Monitor 工具就是解决这类问题的，这一篇我们给 My Claude Code 加上相同的能力：把命令的非空输出行记成事件，持续推送给模型。

更准确地说，后台 job 推送的只是「任务结束了」这个信号，具体结果仍由模型从日志文件中按需读取；而 monitor 推送的则是所有符合条件的事件。事件也可以主动激活 Agent，不需要等用户发消息。

## 先跑起来看看

完整代码如下，下载到本地可以直接运行：

[交互演示请在原站打开](https://labuladong.online/zh/ai-coding/coding-agent/monitor/)

依赖和前面的项目一样，配好 [API Key](https://labuladong.online/zh/ai-coding/basics/api-and-apikey/) 就能启动。假设当前目录跑着一个服务，日志写在 `app.log` 里，让 Agent 盯着它：

模型自己选择了 monitor 工具，还主动给 `grep` 加了 `--line-buffered` 参数。这条规则来自工具描述，后面会解释原因。工具启动后，这轮对话立即结束，输入框回到你手里，监控进程继续在后台运行。

和其他后台 job 一样，输入框下方的状态栏会多出一个 `1 monitor` 的计数，`/jobs` 命令能看到细节：

过了一会，服务出问题了，日志里连着出现两行 ERROR。空闲 watcher 很快发现了这些事件，一条 `<monitor-event>` 通知把 Agent 从待机中唤醒：

和后台任务的结束通知不同，此刻监控进程还在运行。非空输出行会先进入事件队列，同一轮投递前积累的多行事件会合并进一个 `<monitor-event>`。这个过程会持续到监控超时、被终止，或者被监控的命令自己退出。

为了实现这套机制，这次新增和修改了这些代码：

```
coding-agent-monitor/
├── background_jobs.py     # ← 改动：monitor 型 job、事件队列、限流与熔断
├── main.py                # ← 改动：空闲唤醒同时投递 monitor 事件
├── session.py             # ← 改动：/resume 列表跳过 monitor 事件文本
├── subagents.py           # ← 改动：monitor 不开放给 sub agent
├── agent/
│   ├── core.py            # ← 改动：system prompt 补 monitor 使用引导
│   ├── hooks.py           # ← 改动：job 通知 builder 换成统一出口
│   ├── reminders.py       # ← 改动：新增 <monitor-event> 通知构造
│   └── tools/
│       ├── __init__.py    # ← 改动：注册 monitor 工具
│       └── monitor.py     # ← 新增：monitor 工具
└── ui/
    ├── input_ui.py        # ← 改动：状态栏的 monitor 任务计数
```

## monitor 型 job

monitor 不需要另起一套任务系统，它就是 job 注册表里的第三种 job。

`Job` 的 `kind` 字段增加第三种取值 `"monitor"`，job id 使用 `m` 前缀，和 `b` 开头的 shell job、`a` 开头的 agent job 区分开。进程组终止逻辑、`/jobs` 面板、`job_kill` 工具、退出时清理等能力都可以继续复用。

真正的差异只有一处：进程输出的去向。

用 `spawn_shell` 起进程时，stdout 直接重定向进日志文件，输出根本不经过 Python 层。模型想看输出，自己 `read_file` 读那个文件就行，程序不必在内存里留一份。

但现在实现 monitor 工具时不行，python 层需要亲手拿到每一行输出，因为它们是要实时推给模型的事件。

所以创建进程时改用 `PIPE`，让输出流回程序手里。 是 `spawn_shell`、`spawn_agent` 之后的第三个创建方法：

```
# 创建监视器
async def spawn_monitor(self, command: str, description: str, timeout: float | None) -> Job:
    job_id = _new_job_id("m")
    log_path = self._jobs_dir / f"{job_id}.log"
    # 和 spawn_shell 的关键差异：输出必须通过 PIPE 管道
    # 逐行读取并转换为事件
    proc = await asyncio.create_subprocess_shell(
        command, stdout=asyncio.subprocess.PIPE, stderr=subprocess.STDOUT,
        limit=1024 * 1024, **_process_group_kwargs()
    )
    pid = proc.pid
    job = Job(
        id=job_id, kind="monitor", description=description,
        log_path=log_path, kill_func=lambda: _kill_process_tree(pid),
    )
    self._jobs[job_id] = job
    # 读行协程，一直读到进程退出或监控被停掉
    watcher = asyncio.create_task(self._pump_monitor(job, proc, timeout))
    self._watchers.add(watcher)
    watcher.add_done_callback(self._watchers.discard)
    return job
```

逐行读取输出的逻辑由  负责：

```
async def _pump_monitor(self, job, proc, timeout):
    # 超时定时器，到点还在跑就停掉监控
    timer = asyncio.create_task(self._monitor_timeout(job, timeout)) if timeout is not None else None
    # 行缓冲，模型随时 read_file 都能看到已经产出的输出
    log_file = open(job.log_path, "w", encoding="utf-8", buffering=1)
    try:
        try:
            # 流式读取每一行日志
            async for raw in proc.stdout:
                line = raw.decode(errors="replace").rstrip("\r\n")
                # 写入日志文件
                log_file.write(line + "\n")
                if not line:
                    continue
                # 非空日志行推入事件队列
                job.push_event(line)
                if job.dropped_total >= MAX_DROPPED_EVENTS:
                    # 累计丢弃过多，触发熔断
                    # 因为有时模型写的过滤条件不够好，可能产生大量事件，瞬间撑满上下文
                    self._stop_monitor(job, "monitor 已停止：输出太多，请用更精确的过滤条件重新挂载")
                    break
        except ValueError:
            self._stop_monitor(job, "monitor 已停止：单行输出过长，请先在命令中截断或过滤")
            await proc.wait()
            return

        returncode = await proc.wait()
        # 已经是 killed，说明进程是用户停掉的
        if job.status == "killed":
            return
        # 走到这里才是被监控的命令自己退出了，按 exit code 记录终态
        job.returncode = returncode
        job.status = "completed" if returncode == 0 else "failed"
        # 任务结束消息也走事件通道
        # 标记为已通知就不会再走一遍 job 完成通知
        job.notified = True
        job.pending_events.append(f"[monitor 已停止：被监控的命令自己退出了，exit code {returncode}]")
    finally:
        log_file.close()
        if timer:
            timer.cancel()
```

这段代码就是 monitor 的核心模型：**合并后的 stdout/stderr 每产生一个非空输出行，就进入事件队列；进程退出，监控随之结束**。

`async for raw in proc.stdout` 逐行消费进程输出。所有行都写进日志文件留档，非空行再调用 `push_event` 进入待推送的事件队列。

日志文件让 monitor 和其他 job 保持了同一个约定：已经读取到的输出写入文件，模型可以随时用 `read_file` 查看，用户也可以自己执行 `tail -f`。事件负责及时通知，日志负责保留记录。

你可能还有疑问，类似 `tail -f` 这样的命令永远不会自己退出，怎么结束？

答案是 `timeout` 参数对应的超时定时器。 到点后调用  终止监控：

```
async def _monitor_timeout(self, job, timeout):
    await asyncio.sleep(timeout)
    if job.status == "running":
        self._stop_monitor(job, f"monitor 已停止：到了 {int(timeout)} 秒的超时上限，还需要监控就重新挂载")

def _stop_monitor(self, job, note):
    # 停止说明直接入队，不受限流影响
    job.pending_events.append(f"[{note}]")
    self.kill(job.id)
```

超时说明同样作为最后一个事件送达，模型看到后如果觉得还需要监控，重新挂载一个就是了。

默认超时 300 秒，模型可以按需调大，开头的演示里它就自己传了 1800。真需要跑满整个会话的监控，比如长驻盯着 dev server 的报错，传 `persistent=True` 就不设超时定时器，会话结束时由注册表统一发出停止请求。

## 事件多了怎么办

monitor 的事件推送模式带来一个后台任务从来不用操心的问题。

后台任务的输出再多也无所谓，反正都在磁盘上，模型按需去读，读多少自己控制；而 monitor 推送的每个事件都会直接进入 LLM 的上下文，主动权在事件源手里。

由于 [上下文是有限资源](https://labuladong.online/zh/ai-coding/basics/messages-and-tokens/)，如果事件源的过滤条件过宽，或者被监控的服务短时间大量输出日志，都可能迅速占用上下文。

因此必须限制事件规模，这里设计了三道防线，前两道都集中在  这一个入口里：

```
# 事件速率上限：10 秒内最多推 20 条
EVENT_WINDOW = 10.0
MAX_EVENTS_PER_WINDOW = 20
# 待推送队列的容量上限
MAX_PENDING_EVENTS = 200
# 累计丢弃到这个数，说明过滤条件太宽，直接自停
MAX_DROPPED_EVENTS = 100
# 单条事件的长度上限
MAX_EVENT_CHARS = 500

def push_event(self, line: str) -> None:
    now = time.monotonic()
    # 窗口过期就重开一个，计数清零
    if now - self.window_start >= EVENT_WINDOW:
        self.window_start = now
        self.window_count = 0
    self.window_count += 1
    # 超出窗口预算、或队列已经堆满：只累加丢弃计数，不入队
    if self.window_count > MAX_EVENTS_PER_WINDOW or len(self.pending_events) >= MAX_PENDING_EVENTS:
        self.dropped_events += 1
        self.dropped_total += 1
        return
    self.pending_events.append(line[:MAX_EVENT_CHARS])
```

第一道防线是限流：每个 10 秒固定窗口最多接收 20 条事件，超出的丢弃，它限制的是每个窗口内进入队列的数量。

第二道防线是队列上限。事件入队后要等待投递，如果模型迟迟没有取走，单个 monitor 最多积累 200 条，之后的事件同样丢弃。再配上入队时 500 字符的单条截断，可以控制单个 monitor 一次投递最多 200 * 500 = 100000 字符的事件。

第三道防线是熔断，它由 `push_event` 累计的丢弃数触发。一个持续刷屏的 monitor 通常说明过滤条件太宽，继续运行只会不断消耗资源，需要主动终止。

每处理一条就检查事件的累计丢弃数，达到 100 条便终止整个监控：

```
job.push_event(line)
if job.dropped_total >= MAX_DROPPED_EVENTS:
    self._stop_monitor(job, "monitor 已停止：输出太多，请用更精确的过滤条件重新挂载")
    break
```

注意丢弃计数有两个，分工不同。`dropped_events` 记录本次通知需要上报的丢弃数，通知后清零；`dropped_total` 持续累计，专门用于触发熔断。

两者分开记录，因此通知后清零 `dropped_events` 不会影响 `dropped_total` 的熔断判断。

最后，丢弃从来不是悄悄发生的。丢了多少条会写进下一条通知的 `<dropped>` 字段，连同「用更精确的过滤条件重新挂载」的建议一起给模型。限流保护的是上下文，上报保证了模型知道自己错过了东西，可能需要补救。

## 事件怎么送进对话

事件进入队列后，还要通过通知通道送给模型，这里继续复用后台任务已有的通知基础设施。

把每个 monitor 自上次投递后积累的事件拼成一个 `<monitor-event>` 块，它和 `<task-notification>` 是两种并列的通知：

```
from html import escape as escape_xml

def build_monitor_event_text(registry):
    popped = registry.pop_events()
    if not popped:
        return None
    blocks = []
    for job, events, dropped in popped:
        # 有丢弃就附上 <dropped> 字段，提醒模型收窄过滤条件
        omitted = f"<dropped>另有 {dropped} 条事件因为输出过快被省略，需要的话用更精确的过滤条件重新挂载</dropped>\n" if dropped else ""
        description = escape_xml(job.description, quote=False)
        event_text = escape_xml(chr(10).join(events), quote=False)
        blocks.append(
            "<monitor-event>\n"
            f"<task-id>{job.id}</task-id>\n"
            f"<description>{description}</description>\n"
            f"<events>\n{event_text}\n</events>\n"
            f"{omitted}"
            "</monitor-event>"
        )
    return "\n\n".join(blocks)
```

这里的  和 [让 Agent 在后台运行命令](https://labuladong.online/zh/ai-coding/coding-agent/background/) 中的 `pop_unnotified` 逻辑相同，都是取出即清空：

```
def pop_events(self):
    out = []
    for job in self._jobs.values():
        if not job.pending_events and not job.dropped_events:
            continue
        out.append((job, job.pending_events, job.dropped_events))
        job.pending_events = []
        job.dropped_events = 0
    return out
```

取出事件时必须同时清空，因为通知有两条投递路径：

第一条是 Agent 运行中的 。事件在一轮工具调用期间到达时，hook 会在下一次模型请求前把通知追加到 messages。

第二条是 Agent 空闲时的 。它发现新事件后会主动提交一轮系统对话，把 Agent 唤醒。

两条路径谁先执行，谁就取走当前批次；另一条路径便拿不到同一批事件，从而避免重复推送。

它们现在统一改为调用 ，把后台任务完成通知和 monitor 事件构建成一条消息：

```
def build_job_notifications(registry):
    # job 完成通知在前，monitor 事件在后，两类通知一次取齐
    parts = [build_job_reminder_text(registry), build_monitor_event_text(registry)]
    return "\n\n".join(p for p in parts if p) or None
```

## 教模型用好 monitor

机制都齐了，最后暴露给模型的  本身反而简单，创建 job，把 id 和日志路径答复给模型：

```
async def monitor(
    ctx: RunContext[AgentDeps],
    command: str,
    description: str,
    timeout: int = 300,
    persistent: bool = False,
) -> str:
    if timeout <= 0:
        raise ValueError("timeout 必须是正整数")
    registry = ctx.deps.job_registry
    job = await registry.spawn_monitor(command, description, None if persistent else timeout)
    return (
        f"monitor 已启动，job id: {job.id}\n"
        f"输出日志：{job.log_path}（随时可用 read_file 查看已记录输出）\n"
        "非空输出行会通过 <monitor-event> 通知送达。不要原地等待；用 job_kill 可以随时停掉它。"
    )
```

但这个工具好不好用，很大程度上取决于模型能不能写对 `command` 参数。监控命令需要自带过滤、处理缓冲并覆盖失败场景，这些规则都写在 docstring 的工具描述里。

### 一次通知还是持续通知

首先按  来选工具：

> 按通知次数选择工具。只需要一次通知（如「构建完成时告诉我」），就用 run_command 的 run_in_background=True，并配一条满足条件就退出的命令，例如 `until grep -q "Ready" dev.log; do sleep 1; done`。
> 
> 每次发生都要通知时才用 monitor，例如 `tail -n 0 -F app.log | grep --line-buffered "ERROR"`，或者用 `while true` 循环轮询远端状态。

「构建完成告诉我一声」是一次性需求，后台任务配一条条件满足就退出的命令足够了；「每次出错都告诉我」才需要 monitor。把选型标准写进描述，可以避免模型把所有等待任务都交给 monitor。

### 实时过滤输出

监控管道最容易出错的地方有两个，工具描述里的  是这样写的：

> 管道的每一级都必须逐行刷新输出（flush），否则匹配到的行可能滞留在缓冲区中；grep 因此要加 --line-buffered。
> 
> 管道只传递 stdout，因此命令的 stderr 会绕过过滤器，未经筛选直接进入事件流。写成 `cmd 2>&1 | grep ...`，才能让 stderr 也经过过滤。

第一个问题是缓冲，`grep` 的输出接到管道而不是交互终端时，默认可能等缓冲区填满才一起输出，匹配到的行也就不能及时变成事件。

[GNU grep 手册](https://www.gnu.org/software/grep/manual/html_node/Other-Options.html) 对 `--line-buffered` 的定义就是无论输出设备是什么，都在每行输出后刷新缓冲区。因此开头的演示里，模型主动给 `grep` 带上了 `--line-buffered`。

第二个问题是 stderr 会绕过过滤器。按照 [POSIX 对 shell 管道的定义](https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html)，`|` 只把上一级命令的 stdout 接到下一级命令的 stdin。上一级命令的 stderr 不走这条管道，最终会被外层的 `stderr=STDOUT` 合并进 monitor 读取的流。

比如 `python train.py | grep --line-buffered "step="` 这条命令，`train.py` 打到 stderr 的东西压根不经过 grep，会全部打印出来作为通知事件。

所以一定要用 `2>&1` 的写法，把 stderr 合并进 stdout，它才会和其他输出一样通过 grep 进行过滤。

处理完缓冲和 stderr，工具描述还要 ：

> 沉默不等于成功：只匹配正常输出的过滤条件，进程崩掉时一样一声不吭，而这和「还在跑」看起来完全一样。失败特征也要覆盖，写 `grep -E --line-buffered "step=|Traceback|Error|FAILED"`，而不是只写 `grep --line-buffered "step="`。

比如 `python train.py | grep --line-buffered "step="` 这条命令，补上 `2>&1` 之后，如果 python 脚本本身出现异常会抛出 Traceback 错误堆栈，但是 grep 命令只过滤 `"step="` 关键词，并没有捕获 `Traceback` 关键词，所以即便脚本异常崩溃了，Agent 也不会察觉。

也就是说，「脚本异常崩溃」和「一切正常，暂时没出现关键事件」在模型看来一模一样，它只会安静地等到超时。

所以失败特征也得纳入过滤，异常崩溃才能变成一个事件被推过来，所以 grep 也需要添加对 `Traceback`、`Error` 等关键词的监听。

### 区分事件推送和用户回复

工具描述之外， 里还要防止身份混淆：

```
INSTRUCTIONS = (
    # ...
    "后台 job 是结束时通知你一次，monitor 是运行期间每有事件就通知你一次；"
    "某件事每发生一次你都想知道，就用它。它的事件按自己的节奏到达，"
    "哪怕正好在你等用户答复时冒出来，也不是用户的回复。\n"
    # ...
)
```

monitor 事件可能在任何时候到达。模型刚问完用户一个问题，一条事件恰好出现，如果没有这句引导，模型可能把事件当成用户的回答继续执行。异步注入的消息必须带有清楚的来源标识，这和 `<system-reminder>` 的设计是同一个道理。

monitor 会创建真实进程，因此不能加入只读白名单，仍需经过权限审批。

审批前的高危命令检查可以直接复用 `run_command` 的实现，因为两个工具的参数名相同，只需在  加这一行：

```
permissions.register_self_check("monitor", run_command_self_check)
```

## 总结

到这一篇，job 注册表已经管理三种 job：`b` 前缀的 shell job、`a` 前缀的 agent job、`m` 前缀的 monitor job。

它们共用注册表、日志文件、进程组终止逻辑、`/jobs` 面板和通知投递路径，差异集中在「如何创建任务」和「如何表达结果」。

monitor 与前两种 job 的本质区别在于通知内容。后台任务只推送完成信号，结果由模型从日志中读取；monitor 会把关键的事件内容主动推入对话，模型可以被外部状态变化驱动。

事件推送模式的一个风险是事件源失控可能迅速占满上下文。我们实现的固定窗口限流、待投递队列上限、累计丢弃熔断等机制可以降低事件刷屏的风险，但不能为整个会话的上下文消耗提供严格上界，因此过滤条件仍然是第一道防线，需要聪明的模型写出合理的 shell 命令监控事件。

最后还要用工具描述教模型正确选择 monitor、处理缓冲和 stderr，并覆盖失败信号。这样日志报错、轮询到的状态变化才能可靠地进入对话，让 Agent 在用户消息之外也能被外部事件唤醒。
