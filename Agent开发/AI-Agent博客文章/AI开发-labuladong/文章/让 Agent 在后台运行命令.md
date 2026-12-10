> 原文：[https://labuladong.online/zh/ai-coding/coding-agent/background/](https://labuladong.online/zh/ai-coding/coding-agent/background/)

# 让 Agent 在后台运行命令

我们的 `run_command` 工具从 [动手实现一个 Coding Agent](https://labuladong.online/zh/ai-coding/basics/coding-agent/) 诞生起就有一条写死的规矩：`subprocess.run(..., timeout=10)`，命令 10 秒内跑不完就强行终止、返回报错。

对 `ls`、`git status` 这类命令来说 10 秒绰绰有余，但如果你让 Agent 起一个类似 dev server 这样长时间运行的命令就会出问题：

服务起来 10s 后就被强行终止，模型还会告诉你「命令超时失败了」。跑一遍完整的测试套件、下载一个比较大的依赖包，都可能遇到这个问题。

Claude Code 是怎么解决的？它的 Bash 工具有个 `run_in_background` 参数，模型判断某条命令要跑很久，就把它放到后台执行，立即拿到一个任务 id 继续干别的活；等这个命令结束后，一条通知会送到模型的上下文中，它再回头给用户汇报结果。

这一篇就给 My Claude Code 补上这套后台任务管理机制。顺带说一句，这套机制不是只为 shell 命令设计的，任何「跑得久、结束后要告诉模型」的活都能用到，比如以后要实现的 sub agent 机制，本文先聚焦 shell 命令。

## 先跑起来看看

完整代码如下，下载到本地可以直接运行：

<div class="my-6" data-playground-id="bg" data-project-container="true" data-project-slug="coding-agent-background"><div class="relative overflow-hidden rounded-lg border border-border bg-card" style="scroll-margin-top: var(--header-height, 64px);"><div class="flex min-h-10 items-center gap-1.5 bg-muted/30 px-2 py-1.5 select-none sm:gap-2 sm:px-4 sm:py-2"><svg aria-hidden="true" class="lucide lucide-folder-archive h-4 w-4 shrink-0 text-blue-500" fill="none" height="24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewbox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><circle cx="15" cy="19" r="2"></circle><path d="M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1"></path><path d="M15 11v-1"></path><path d="M15 17v-2"></path></svg><span class="min-w-0 flex-1 truncate text-xs sm:text-sm font-medium" title="my-claude-code 后台任务完整项目">my-claude-code 后台任务完整项目</span><div class="flex shrink-0 items-center gap-0.5 sm:gap-1"></div></div><div><div class="bg-background" style="height: 600px;"><div class="flex h-full overflow-hidden text-[14px]" data-project-file="background_jobs.py"><div class="flex h-full w-8 shrink-0 flex-col items-center gap-2 border-r border-border bg-card py-1.5"><span class="min-h-0 flex-1 truncate font-mono text-[11px] text-muted-foreground/60 [writing-mode:vertical-rl]" title="background_jobs.py">background_jobs.py</span></div><div class="flex-1 overflow-hidden"><div class="relative h-full group/editor"><div class="cm-theme h-full [&amp;_.cm-focused]:!outline-none"><div class="cm-editor ͼ1 ͼ2 ͼ4 ͼ4f ͼ16 ͼ4b ͼ26"><div aria-live="polite" class="cm-announced"></div><div class="cm-scroller" tabindex="-1"><div aria-hidden="true" class="cm-gutters" style="min-height: 3260.56px; position: sticky;"><div class="cm-gutter cm-lineNumbers"><div class="cm-gutterElement" style="height: 0px; visibility: hidden; pointer-events: none;">999</div><div class="cm-gutterElement cm-activeLineGutter" style="height: 19.5938px; margin-top: 4px;">1</div><div class="cm-gutterElement" style="height: 19.5938px;">2</div><div class="cm-gutterElement" style="height: 19.5938px;">3</div><div class="cm-gutterElement" style="height: 19.5938px;">4</div><div class="cm-gutterElement" style="height: 19.5938px;">5</div><div class="cm-gutterElement" style="height: 19.5938px;">6</div><div class="cm-gutterElement" style="height: 19.5938px;">7</div><div class="cm-gutterElement" style="height: 19.5938px;">8</div><div class="cm-gutterElement" style="height: 19.5938px;">9</div><div class="cm-gutterElement" style="height: 19.5938px;">10</div><div class="cm-gutterElement" style="height: 19.5938px;">11</div><div class="cm-gutterElement" style="height: 19.5938px;">12</div><div class="cm-gutterElement" style="height: 19.5938px;">13</div><div class="cm-gutterElement" style="height: 19.5938px;">14</div><div class="cm-gutterElement" style="height: 19.5938px;">15</div><div class="cm-gutterElement" style="height: 19.5938px;">16</div><div class="cm-gutterElement" style="height: 19.5938px;">17</div><div class="cm-gutterElement" style="height: 19.5938px;">18</div><div class="cm-gutterElement" style="height: 19.5938px;">19</div><div class="cm-gutterElement" style="height: 19.5938px;">20</div><div class="cm-gutterElement" style="height: 19.5938px;">21</div><div class="cm-gutterElement" style="height: 19.5938px;">22</div><div class="cm-gutterElement" style="height: 19.5938px;">23</div><div class="cm-gutterElement" style="height: 19.5938px;">24</div><div class="cm-gutterElement" style="height: 19.5938px;">25</div><div class="cm-gutterElement" style="height: 19.5938px;">26</div><div class="cm-gutterElement" style="height: 19.5938px;">27</div><div class="cm-gutterElement" style="height: 19.5938px;">28</div><div class="cm-gutterElement" style="height: 19.5938px;">29</div><div class="cm-gutterElement" style="height: 19.5938px;">30</div><div class="cm-gutterElement" style="height: 19.5938px;">31</div><div class="cm-gutterElement" style="height: 19.5938px;">32</div><div class="cm-gutterElement" style="height: 19.5938px;">33</div><div class="cm-gutterElement" style="height: 19.5938px;">34</div><div class="cm-gutterElement" style="height: 19.5938px;">35</div><div class="cm-gutterElement" style="height: 19.5938px;">36</div></div><div class="cm-gutter cm-foldGutter"><div class="cm-gutterElement" style="height: 0px; visibility: hidden; pointer-events: none;"><span title="Unfold line">›</span></div><div class="cm-gutterElement cm-activeLineGutter" style="height: 19.5938px; margin-top: 4px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 19.5938px; margin-top: 372.281px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 19.5938px; margin-top: 117.562px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 19.5938px; margin-top: 137.156px;"><span title="Fold line">⌄</span></div></div></div><div aria-autocomplete="list" aria-multiline="true" aria-readonly="true" autocapitalize="off" autocorrect="off" class="cm-content" contenteditable="false" data-language="python" role="textbox" spellcheck="false" style="tab-size: 4;" translate="no"><div class="cm-activeLine cm-line"><span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">后台任务执行层：把 shell 命令作为后台 job 运行，输出落盘到日志文件，并跟踪完成状态用于通知。</span></div><div class="cm-line"><span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">__future__</span> <span class="ͼ18">import</span> <span class="ͼ19">annotations</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ18">import</span> <span class="ͼ19">asyncio</span></div><div class="cm-line"><span class="ͼ18">import</span> <span class="ͼ19">os</span></div><div class="cm-line"><span class="ͼ18">import</span> <span class="ͼ19">random</span></div><div class="cm-line"><span class="ͼ18">import</span> <span class="ͼ19">signal</span></div><div class="cm-line"><span class="ͼ18">import</span> <span class="ͼ19">string</span></div><div class="cm-line"><span class="ͼ18">import</span> <span class="ͼ19">subprocess</span></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">dataclasses</span> <span class="ͼ18">import</span> <span class="ͼ19">dataclass</span></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">pathlib</span> <span class="ͼ18">import</span> <span class="ͼ19">Path</span></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">typing</span> <span class="ͼ18">import</span> <span class="ͼ19">Callable</span><span class="ͼ1e">,</span> <span class="ͼ19">Literal</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ19">JOBS_ROOT</span> <span class="ͼ1e">=</span> <span class="ͼ19">Path</span><span class="ͼ1e">.</span><span class="ͼ1c">home</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span> <span class="ͼ1e">/</span> <span class="ͼ1g">".my-claude-code"</span> <span class="ͼ1e">/</span> <span class="ͼ1g">"jobs"</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ19">_ID_ALPHABET</span> <span class="ͼ1e">=</span> <span class="ͼ19">string</span><span class="ͼ1e">.</span><span class="ͼ19">digits</span> <span class="ͼ1e">+</span> <span class="ͼ19">string</span><span class="ͼ1e">.</span><span class="ͼ19">ascii_lowercase</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">def</span> <span class="ͼ1c">_new_job_id</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span> -&gt; <span class="ͼ19">str</span>:</div><div class="cm-line"> <span class="ͼ1l"># 随机 id 而非自增计数：重启进程后恢复会话也不会撞车、不会覆盖旧日志</span></div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ1g">"b"</span> <span class="ͼ1e">+</span> <span class="ͼ1g">""</span><span class="ͼ1e">.</span><span class="ͼ1c">join</span><span class="ͼ1e">(</span><span class="ͼ19">random</span><span class="ͼ1e">.</span><span class="ͼ1c">choices</span><span class="ͼ1e">(</span><span class="ͼ19">_ID_ALPHABET</span><span class="ͼ1e">,</span> <span class="ͼ19">k</span><span class="ͼ1e">=</span><span class="ͼ1d">8</span><span class="ͼ1e">)</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ19">JobStatus</span> <span class="ͼ1e">=</span> <span class="ͼ19">Literal</span><span class="ͼ1e">[</span><span class="ͼ1g">"running"</span><span class="ͼ1e">,</span> <span class="ͼ1g">"completed"</span><span class="ͼ1e">,</span> <span class="ͼ1g">"failed"</span><span class="ͼ1e">,</span> <span class="ͼ1g">"killed"</span><span class="ͼ1e">]</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ19">_STATUS_TEXT</span> <span class="ͼ1e">=</span> <span class="ͼ1e">{</span></div><div class="cm-line"> <span class="ͼ1g">"completed"</span>: <span class="ͼ1g">"执行成功"</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1g">"failed"</span>: <span class="ͼ1g">"执行失败"</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ1g">"killed"</span>: <span class="ͼ1g">"已被终止"</span><span class="ͼ1e">,</span></div><div class="cm-line"><span class="ͼ1e">}</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1l">@</span><span class="ͼ19">dataclass</span></div><div class="cm-line"><span class="ͼ17">class</span> <span class="ͼ1b">Job</span>:</div><div class="cm-gap" style="height: 2547.19px;"></div></div><div aria-hidden="true" class="cm-layer cm-layer-above cm-cursorLayer" style="z-index: 150; animation-duration: 1200ms;"><div class="cm-cursor cm-cursor-primary" style="left: 47.8594px; top: 5px; height: 17px;"></div></div><div aria-hidden="true" class="cm-layer cm-selectionLayer" style="z-index: -2;"></div></div></div></div><div class="absolute right-2 top-2 flex flex-col gap-1 opacity-0 transition-opacity group-hover/editor:opacity-100 focus-within:opacity-100"></div></div></div></div></div></div></div></div>

依赖和前面的项目一样，配好 [API Key](https://labuladong.online/zh/ai-coding/basics/api-and-apikey/) 就能启动。让它执行一条明显要跑很久的命令，注意我并没有要求它放后台执行：

模型自己决定了用后台方式执行，这轮对话立即结束，输入框回到你手里。此时命令还在后台跑着，输入框下方的状态栏会多出一个 `1 shell` 的计数，用 `/jobs` 命令能看到细节：

此时 Agent 处于待机状态，并没有工作。你可以继续跟 Agent 聊天、让它干别的活，和这个后台任务互不干扰。

30 秒后命令跑完，终端里冒出一行完成提示，同时一条 `<task-notification>` 通知送到 Agent 面前：

如果 Agent 处于待机状态，这条 `<task-notification>` 通知会自动唤醒 Agent，告诉它任务已完成。然后 Agent 会开始工作，去读取任务的日志文件，主动跟你汇报结果。

另外，和 Claude Code 的交互类似：如果有一条耗时命令在前台执行，用户也可以按 ctrl+b 快捷键把它转入后台运行，继续和模型讨论其他问题。

为了实现这套机制，这次新增和修改了这些代码：

```
coding-agent-background/
├── background_jobs.py     # ← 新增：job 注册表，起进程、盯状态、终止进程树
├── main.py                # ← 改动：空闲唤醒轮询、退出时清理
├── permissions.py         # ← 改动：job_kill 进只读白名单，免审批
├── session.py             # ← 改动：/resume 列表跳过通知文本
├── agent/
│   ├── core.py            # ← 改动：system prompt 补一段后台用法引导
│   ├── deps.py            # ← 改动：AgentDeps 挂上 job 注册表
│   ├── hooks.py           # ← 改动：注册 job 通知 builder
│   ├── reminders.py       # ← 改动：任务完成后发送 <task-notification> 通知
│   └── tools/shell.py     # ← 改动：run_command 支持后台 + 新工具 job_kill
└── ui/
    ├── commands.py        # ← 改动：新增 /jobs 命令
    └── input_ui.py        # ← 改动：ctrl+b 转后台快捷键、状态栏后台任务计数
```

## 如何实现后台任务

「后台执行一条命令」其实很简单，拆开就是几件事：

1. 起一个进程，但不需要等它结束，工具调用立即返回；
2. 进程的输出得找地方存储，不能丢掉；
3. 得盯着进程，知道它什么时候结束、成功还是失败；
4. 进程结束之后，要把相关的信息发送给模型。

前三件事由新模块 `background_jobs.py` 负责，第四件事（通知）单独一节讲。

`background_jobs.py` 模块的核心是一个 ，每个会话一份，管理本会话起过的所有 job。每个 job 用一个 dataclass 记录：

```
JobStatus = Literal["running", "completed", "failed", "killed"]

@dataclass
class Job:
    id: str
    # 目前只有 "shell"，后续还会添加 subagent 等类型
    kind: str
    description: str
    # Job 的日志输出存储到文件
    log_path: Path
    status: JobStatus = "running"
    returncode: int | None = None
    # 是否已经通知过模型
    notified: bool = False
    # False 表示前台命令，用户可以按 ctrl+b 转化为后台命令
    background: bool = True
    # 终止这个 job 用的回调函数，由创建方注入
    kill_func: Callable[[], None] | None = None
```

`id` 是 `b` 前缀拼上 ，比如 `brf0slghl`，模型和用户都拿它指代一个 job：

```
_ID_ALPHABET = string.digits + string.ascii_lowercase

def _new_job_id() -> str:
    return "b" + "".join(random.choices(_ID_ALPHABET, k=8))
```

这个 id 的两部分都有讲究。前缀 `b` 标的是 job 的类型（取 bash 的首字母）：光看 id 就知道它是个后台 shell 任务，以后加入 sub agent 型的 job，换个 `a` 前缀就能一眼区分开。

后半段用随机字符而不是 1、2、3 自增计数，是因为日志文件按 id 命名，而自增计数是内存里的变量，重启程序后会从头数起，新 job 的日志就可能把上次运行留下的同名旧日志覆盖掉，随机 id 天然没这个隐患。

`status` 有四个状态：运行中、成功、失败、被终止。`notified` 表示这个 job 结束后是否已经通知过模型，用来防止重复通知；`background` 区分后台 job 和前台命令。

起进程的代码在  里：

```
async def spawn_shell(self, command: str, background: bool = True) -> Job:
    job_id = _new_job_id()
    log_path = self._jobs_dir / f"{job_id}.log"
    log_file = open(log_path, "wb")
    # 单独起一个进程组
    proc = await asyncio.create_subprocess_shell(
        # 把输出、错误都重定向到日志文件 log_file 中持久化存储
        # 方便 Agent 查询
        command, stdout=log_file, stderr=subprocess.STDOUT,
        start_new_session=True,
    )
    pid = proc.pid
    job = Job(
        id=job_id, kind="shell", description=command,
        log_path=log_path, background=background,
        # 回调函数，用户终止任务时，调用这个函数终止进程
        kill_func=lambda: _kill_process_tree(pid),
    )
    self._jobs[job_id] = job
    # watcher 协程盯着进程结束，负责更新 job 状态
    watcher = asyncio.create_task(self._watch(job, proc, log_file))
    self._watchers.add(watcher)
    watcher.add_done_callback(self._watchers.discard)
    return job
```

`asyncio.create_subprocess_shell` 把进程创建出来就返回，不会阻塞。创建进程的参数很关键，我们一个个来看。

首先，`stdout=log_file, stderr=subprocess.STDOUT` 将进程的 stdout（标准输出流）和 stderr（错误输出流）合并到一起，保存到 `log_file` 文件中。

把所有输出实时写入到磁盘上，查看起来就很方便。我们的 Agent 早就有 `read_file` 工具，所以根本不需要为「查看 job 输出」新加一个工具。因为创建后台任务时会返回日志路径，模型想看任务进度的话直接用 `read_file` 工具读这个日志文件就行。

而且不必等命令跑完，日志是边跑边写的，每读一次拿到的就是最新输出，dev server 有没有起来、测试跑到第几个、报了什么错，模型都能自己去看。

对用户来说也一样，`/jobs` 命令列出的日志路径，你随时可以自己 `tail -f` 盯着看。日志文件还天然持久，命令结束甚至程序退出后，输出都还在磁盘上。

`asyncio.create_subprocess_shell` 还有一个关键的参数：`start_new_session=True`，它让命令跑在一个独立的进程组里，这是为终止 job 准备的。

比如像 `npm run dev` 这种命令，会派生出一串子进程，子进程还可能继续创建子进程，形成一个树形结构。只终止 shell 进程本身（根节点）的话，挂载它底下的子进程（叶子节点）会变成孤儿继续运行，浪费系统资源。

有了进程组，终止时，整组进程就会一并退出：

```
def _kill_process_tree(pid: int) -> None:
    try:
        # 对整个进程组发送终止信号
        os.killpg(os.getpgid(pid), signal.SIGTERM)
    except ProcessLookupError:
        pass
```

那么进程什么时候结束呢？我们让一个 盯着：

```
async def _watch(self, job, proc, log_file):
    # 等待进程返回
    returncode = await proc.wait()
    # 进程结束后关闭日志文件，记录返回值和结束状态
    log_file.close()
    if job.status == "killed":
        return
    job.returncode = returncode
    job.status = "completed" if returncode == 0 else "failed"
```

进程退出后，watcher 按 exit code 把 job 标成 `completed` 或 `failed`。如果 job 已经被人为终止（状态是 `killed`），就什么都不改，保持 `killed` 状态。

## 引导模型使用后台任务

首先我们要修改 ：

```
# 新增一个 run_in_background 参数
async def run_command(
    ctx: RunContext[AgentDeps], command: str, run_in_background: bool = False
) -> str:
    registry = ctx.deps.job_registry
    # 所有 shell 命令都放入 job 注册表
    # 这样用户随时能按 ctrl+b 把前台任务转入后台
    job = await registry.spawn_shell(command, background=run_in_background)
    if run_in_background:
        # 后台任务直接返回，不阻塞
        return _background_notice(job, f"已放入后台运行，job id: {job.id}")

    start = time.monotonic()
    # 每隔 0.05 秒轮询前台任务的完成状态
    while job.status == "running" and not job.background:
        if time.monotonic() - start > FOREGROUND_TIMEOUT:
            registry.kill(job.id)
            return f"[错误] 命令执行超时（{FOREGROUND_TIMEOUT}秒）；长驻或耗时命令请改用 run_in_background=True 重新执行"
        await asyncio.sleep(0.05)

    # 变为后台任务
    if job.background:
        # 用户用 ctrl + b 快捷键将前台任务转为后台任务
        return _background_notice(job, f"用户把这条命令转入了后台，它作为 job {job.id} 继续运行")

    output = job.log_path.read_text(errors="replace")
    if job.returncode != 0:
        output += f"\n[错误] exit code {job.returncode}"
    return output or "(无输出)"


# 给模型看的工具返回内容
def _background_notice(job, lead: str) -> str:
    return (
        f"{lead}\n"
        f"输出日志：{job.log_path}（随时可用 read_file 查看）\n"
        "完成后你会收到 <task-notification> 通知，不要原地等待。"
    )
```

后台任务（`run_in_background=True`）的分支很简单，创建 job，立即把 job id 和日志路径返回给模型，这轮工具调用就算完事了。

有意思的是前台分支：

第一个变化是**前台命令也统一经注册表起进程**了，和后台命令走同一个 `spawn_shell`，区别只是 `background` 标志。

第二个变化是等待方式，不再死等 `subprocess.run` 返回，而是每 50 毫秒轮询 job 的状态。

为什么这么改？因为循环随时可以因为进程结束以外的原因退出，比如 `job.background` 字段被设置为 True，那么我们就应该退出循环，直接将任务移到后台。

前面提过的 ctrl+b 转后台就是这么实现的：前台命令本来就在注册表里，看到 `ctrl+b` 后，把 job 的 `background` 标志设置为 `True`，`run_command` 的等待循环发现标志变了，立刻告诉模型「用户把这个任务转入了后台」，就不用等待任务结束了。

超时的处理也升级了，以前超时只会抛回一句超时的报错，现在的错误信息里明确提示模型「请改用 run_in_background=True 重新执行」。工具的返回值就是模型的眼睛，把建议写进错误信息里，模型看到就会自己换姿势重试，不需要麻烦用户。

当然，光给工具添加参数还不够，模型得知道什么时候用它。除了  里的说明， 里也补了一段引导：

```
INSTRUCTIONS = (
    # ...
    "长驻或耗时命令（dev server、长测试）用 run_command 的 run_in_background=True "
    "放到后台执行——只在不需要立刻拿到结果时使用，命令末尾不需要加 &。"
    "后台 job 结束后你会收到 <task-notification> 通知，所以不要主动轮询等待；"
    "期间可以用 read_file 读它的日志文件查看已有输出，也可以用 job_kill 提前终止。"
    # ...
)
```

这段话交代了三件事：什么样的命令该放后台、放后台了之后不需要干等（通知会来的）、想看输出或想终止任务分别用什么工具。开头的例子中，模型面对类似 `sleep 30` 这种命令，自动选择了后台执行，靠的就是这段引导。

引导里提到的  是配套的新工具：

```
def job_kill(ctx: RunContext[AgentDeps], job_id: str) -> str:
    registry = ctx.deps.job_registry
    job = registry.get(job_id)
    if job is None:
        raise ModelRetry(f"job {job_id} 不存在")
    if not registry.kill(job_id):
        return f"job {job_id} 已经结束（{job.status}），无需终止"
    return f"job {job_id} 已终止"
```

模型可以主动终止一个不再需要的 job，比如用户说「算了别跑了」，或者模型自己发现用错了命令。

`job_kill` 最终调的就是注册表的 `kill` 方法，它再通过创建 job 时注入的 `kill_func` 回调，把整个进程树一起终结。权限上这个工具进了只读白名单、调用不弹审批：它只能终止 Agent 自己起的 job，而起进程那一步已经审批过了，终止只是把影响收回来，不必再问一次。

## 跑完了怎么通知模型

先看任务完成的通知内容，由  函数统一拼装，用 `<task-notification>` 标签包起来：

```
def build_job_reminder_text(registry):
    # 取出所有已完成，但还未通知的任务
    jobs = registry.pop_unnotified()
    if not jobs:
        return None
    blocks = []
    # 组装任务执行的结果
    for job in jobs:
        blocks.append(
            "<task-notification>\n"
            f"<task-id>{job.id}</task-id>\n"
            f"<task-type>{job.kind}</task-type>\n"
            f"<output-file>{job.log_path}</output-file>\n"
            f"<status>{job.status}</status>\n"
            f"<summary>{job.summary()}，可用 read_file 读输出文件</summary>\n"
            "</task-notification>"
        )
    # 将任务执行结果返回给模型
    return "\n\n".join(blocks)
```

五个字段分别是 job id、类型、输出文件路径、结束状态和一句总结（`job.summary()`）。信息给足，模型拿到通知不用再反问，直接就能决定下一步：要么读日志汇报结果，要么先继续手头的活，待会再处理。

注意开头的 ，它从注册表里取出「已结束但还没通知」的 job，取的同时就把它们标记为已通知：

```
def pop_unnotified(self):
    # 找到所有已完成且还未通知的任务
    done = [j for j in self._jobs.values()
            if j.background and j.status != "running" and not j.notified]
    for job in done:
        # 把这些任务标记为已通知
        job.notified = True
    return done
```

最后一步，把这条任务完成的通知推送给模型。那么先要想清楚，任务结束的那一刻 Agent 可能正在干嘛？有两种情况：

第一种情况是 Agent 正在一轮对话里干活，比如正在改代码；第二种情况是 Agent 的一轮对话已经结束了，程序闲着等输入，用户可能已经去泡咖啡了。

**但通知的本质就是把通知消息塞进下一次发给模型的请求里**，所以无论哪种情况，我们的处理方式是统一的：在下一次请求模型 API 的 [messages 数组](https://labuladong.online/zh/ai-coding/basics/messages-and-tokens/) 中，追加任务完成的消息。

如果 Agent 正在干活，就在下次 API 请求的时候追加通知消息；如果 Agent 正闲着等待用户输入，就把通知消息作为用户输入，激活 Agent 循环，开始干活。

### 情况一，工作时通知

第一种情况，模型正在干活，那我们就在下次 API 请求的时候追加通知消息。

[更灵活的上下文注入机制](https://labuladong.online/zh/ai-coding/coding-agent/context-injection/) 里我们建过一个 reminder builder 扩展点，每次向模型发请求前，所有注册过的 builder 依次跑一遍，谁产出了内容就拼进本次请求。现在只需新增一个 ：

```
def _build_job_reminder(ctx, messages):
    # 代码见上文，获取已完成的 job 注入通知信息
    return build_job_reminder_text(ctx.deps.job_registry)

# 注册 job reminder 扩展
_REMINDER_BUILDERS = (_build_file_reminder, _build_task_reminder, _build_job_reminder)


# 在模型请求之前自动注入一些信息
@hooks.on.before_model_request
async def _inject_reminders(ctx, request_context):
    messages = list(request_context.messages)
    appended = []
    for builder in _REMINDER_BUILDERS:
        text = builder(ctx, messages + appended)
        if text is None:
            continue
        appended.append(ModelRequest(parts=[UserPromptPart(content=text)]))
        print_system_text(text)
    if not appended:
        return request_context
    # 在 API 请求的 messages 数组尾部追加任务完成的信息
    return dataclasses.replace(request_context, messages=messages + appended)
```

对模型来说，这条通知和用户亲手敲的一句话没有区别，它读到了自然会做出反应。

### 情况二，空闲时通知

第二种情况，Agent 的一轮对话已经结束了，程序闲着等输入。这时候没有「下一次请求」可以搭车，那就主动触发一次请求。

`main.py` 里起了一个，每秒扫描一次任务列表：

```
async def watch_jobs():
    while True:
        await asyncio.sleep(1)
        if not repl.is_idle:
            continue
        # 每秒获取任务完成的通知
        text = build_job_reminder_text(state.job_registry)
        if text:
            # 如果有新通知，则触发 Agent 循环
            # 和用户手动发送一条消息的效果类似
            repl.submit_system(text)
```

发现程序正闲着，而且攒着还没通知的完成 job，就把通知文本作为一轮系统触发的对话提交给 Agent，效果等同于有人替你输入了这条通知。

模型收到 `<task-notification>` 通知后，就会自行读取日志，并决定下一步该做什么。

最后还有一件很重要的事：后台 job 是真实的操作系统进程，当前会话结束的时候，也应该清理掉这个会话创建的所有进程，否则就会出现进程泄露。

注册表准备了一个  方法清场，把还在跑的 job 挨个终止：

```
def shutdown(self) -> int:
    running = self.running()
    for job in running:
        # 依次终止所有任务
        self.kill(job.id)
    return len(running)
```

在调用 `/new` 和 `/resume` 命令切换会话，或者调用 `/exit` 命令退出程序时，就会调用这个方法关闭当前会话的所有后台任务，避免进程泄露，持续占用操作系统资源。

## 总结

回顾一下这套后台任务机制的几个关键组成部分：

执行层是 `background_jobs.py` 的 job 注册表：异步创建进程、watcher 协程盯着结束改状态、使用进程组确保整组进程能一并终止、进程的输出都保存到文件中，方便查询和追溯。

模型层面，工具描述和 system prompt 都会引导使用 `run_in_background` 参数，模型自己判断哪条命令该放后台；用户层面，可以使用 ctrl+b 快捷键随时把前台命令转为后台任务。

任务完成的通知机制很简单，就是直接在下次模型 API 调用时，把任务完成结果追加到 [messages 数组](https://labuladong.online/zh/ai-coding/basics/messages-and-tokens/) 中。

其实你会发现，这套机制并没有绑死在 shell 命令上，而是可以适配所有长时间运行的任务。

因为注册表按 job 抽象而不是按进程抽象，`Job` 有自定义的 `kind` 字段，终止动作是可以自定义的回调函数。

下一篇文章会实现 sub agent，sub agent 一般也会花比较长的时间运行，也可以利用这套后台运行机制创建 `kind="agent"` 的 job，注册表、日志、通知、`/jobs` 面板全部直接复用，模型和用户不需要学任何新概念，非常优雅。

聪明的 LLM 结合我们合理的工程抽象，就能用很简单的代码实现出强大的工具，也许这就是 Agent 开发的乐趣吧！
