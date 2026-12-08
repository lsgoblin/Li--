> 原文：[https://labuladong.online/zh/ai-coding/coding-agent/subagent/](https://labuladong.online/zh/ai-coding/coding-agent/subagent/)

# 实现 Sub Agent 机制

[让 Agent 在后台运行命令](https://labuladong.online/zh/ai-coding/coding-agent/background/) 的结尾说过，后台任务机制不是只为 shell 命令设计的，任何「跑得久、结束后要告诉模型」的活都能用。这一篇就来兑现：实现 sub agent。

sub agent 的价值在 [Sub Agent：上下文管理的艺术](https://labuladong.online/zh/ai-coding/basics/sub-agent/) 里已经从使用者视角讲过了：把一个独立性强的任务（探索代码库、审查代码、跑一个独立子任务）整个丢给另一个 agent，它在自己的上下文里搜索、试错几十个回合，最后只把一份报告交回来。主 agent 的上下文不会被这些中间过程污染，宝贵的 context 空间只留给重要的信息。

用过 Claude Code 的读者应该熟悉这个交互：它会自动决定何时创建 agent，立刻回复「agent 已在后台运行」，然后你可以继续跟它聊别的；等 agent 跑完，一条通知把最终报告送到模型面前，它再回头转述给你。最新版的 Claude Code 里，sub agent 默认就是这样后台运行的。

这一篇给 My Claude Code 加上同款的 `run_agent` 工具，你会看到上一篇搭好的 job 注册表、日志、通知机制这次几乎零改动地全部复用。

## 先跑起来看看

完整代码如下，下载到本地可以直接运行：

[交互演示请在原站打开](https://labuladong.online/zh/ai-coding/coding-agent/subagent/)

依赖和前面的项目一样，配好 [API Key](https://labuladong.online/zh/ai-coding/basics/api-and-apikey/) 就能启动。让它派一个 sub agent 出去干活：

注意 `run_agent` 这次工具调用是立即返回的，sub agent 一律在后台运行，这轮对话马上结束，输入框回到你手里。

此时 sub agent 还在后台自己干活，输入框下方的状态栏会多出一个 `1 agent` 的计数，和上一篇的 `1 shell` 同款。用 `/jobs` 命令能看到它：

sub agent 的每一步（思考、工具调用、工具结果）都会实时写进这个日志文件，你随时可以 `tail -f` 盯着它的进度，主 agent 也能用 `read_file` 去看。期间你可以继续跟主 agent 聊天、让它干别的活，互不干扰。

过一会儿 sub agent 跑完了，终端里冒出一行完成提示，一条 `<task-notification>` 通知同时送到主 agent 面前，最终报告就装在 `<result>` 字段里：

回顾一下这个过程：sub agent 中间跑了多少轮、调了多少次工具，主 agent 全都看不到，它的上下文里只进来了这一条通知。那些中间过程留在 sub agent 自己的上下文里，随任务结束一起丢弃，只有日志文件留档备查。

为了实现这套机制，主要的新增和改动如下：

```
coding-agent-subagent/
├── subagents.py           # ← 新增：agent 类型定义、sub agent 执行器、审批冒泡队列
├── background_jobs.py     # ← 改动：spawn_agent 创建 agent 型 job
├── main.py                # ← 改动：空闲时弹出 sub agent 冒泡上来的审批
├── agent/
│   ├── core.py            # ← 改动：system prompt 补 run_agent 工具的用法
│   ├── reminders.py       # ← 改动：完成通知附带 <result> 报告
│   └── tools/agents.py    # ← 新增：run_agent 工具
└── ui/commands.py         # ← 改动：新增 /agents 命令
```

## 如何创建 sub agent

先回答最核心的问题：sub agent 到底是个啥？

很简单，就是新建一个 `Agent` 实例。它和主 agent 用同一个模型、同一套 pydantic-ai 的 Agent 循环，没有任何魔法。

sub agent 和主 agent 只有三处配置差异：

1. **全新的上下文**。运行 sub agent 时不传对话历史，它的 `messages` 数组里只有交给它的那一条任务 prompt，主 agent 聊了什么它一概不知道。
2. **专属的 system prompt**。sub agent 的 instructions 是按任务类型单独写的，和主 Agent 不是同一份。
3. **裁剪过的工具集**。sub agent 只拿到完成任务所需的工具，有些工具刻意不给它。

这三处差异体现在  这个数据结构上，每种 agent 类型对应一个：

```
@dataclass
class AgentType:
    name: str
    # 给主 agent 看的「什么时候用这个类型」
    description: str
    tool_names: list[str]
    # sub agent 的 system prompt，完全替换主 agent 的那份，不是追加
    instructions: str
    # "built-in" 或自定义 agent 的定义文件路径
    source: str
    # 对应的 Agent 实例
    agent: Agent = field(init=False, repr=False)
```

拿着这份配置构造出真正的 `Agent` 实例：

```
def _register(atype: AgentType) -> None:
    atype.agent = Agent(
        model,
        instructions=[atype.instructions, _sub_env_context],
        tools=_build_tools(atype.tool_names),
        deps_type=AgentDeps,
        capabilities=[sub_hooks],
    )
    _TYPES[atype.name] = atype
```

`instructions` 除了类型自己的 system prompt，还挂了一个 `_sub_env_context`，动态注入工作目录、日期、项目的 AGENTS.md 这些基本环境信息，但不带主 agent 的记忆索引和 task 引导，sub agent 用不上那些。

我们内置了两个类型的 sub agent：

`explore` 类型的 sub agent 负责只读调查，工具只有 `read_file` 和 `run_command`，它的  长这样：

```
EXPLORE_INSTRUCTIONS = (
    "你是一个只读的代码调查 agent，负责在项目里搜索、阅读代码，回答交给你的问题。\n"
    "严禁做任何修改：不要创建或改动文件，run_command 只用于查看和搜索"
    "（ls、grep、find、cat 这类），不要执行有副作用的命令。\n"
    "调查完成后输出一份简洁的报告：结论放前面，附上关键文件路径作为依据。"
    "调用方只能看到你最后输出的报告，看不到中间过程，所以报告要自包含。"
)
```

注意「只读」上了双保险：工具集里压根没有 `edit_file` 和 `write_file`，prompt 里再声明一遍不许做修改。

还要注意 prompt 的最后一句：最终的工作报告是 sub agent 唯一的输出通道，调用方看不到中间过程，所以必须包含关键的上下文信息。这句话决定了 sub agent 会认真写报告，而不是甩一句简单的「做完了」。

另一个内置的 `general` 类型 sub agent 把写文件的工具也一并给了，适合改代码、写测试这类需要动手的独立子任务，它的  是：

```
GENERAL_INSTRUCTIONS = (
    "你是主 agent 派出的 sub agent，独立完成交给你的任务，可以读写文件和执行命令。\n"
    "修改已有文件前必须先用 read_file 读取它。改动局部内容时优先用 edit_file，"
    "新建文件或整体重写才用 write_file。\n"
    "没有人会回答你的提问，拿不准时按最合理的方式处理，并在报告里说明你的取舍。\n"
    "完成后输出一份简洁的最终报告：做了什么、改了哪些文件、关键发现。"
    "调用方只能看到这份报告，看不到中间过程。"
)
```

再看工具集的裁剪。sub agent 的  只有四件套，读文件、改文件、写文件、执行命令：

```
# sub agent 可用的全部工具；run_agent、ask_user_question、task_*、job_kill 都被排除在外
_TOOL_FUNCS = {
    "read_file": read_file,
    "edit_file": edit_file,
    "write_file": write_file,
    "run_command": run_command,
}
```

对比主 agent 的工具列表，以下工具被刻意排除：

- `run_agent` 自己。sub agent 不能再派 sub agent，委派只有一层，否则容易创建过多 sub agent 导致 token 消耗太快。
- [ask_user_question](https://labuladong.online/zh/ai-coding/coding-agent/ask-user-question/) 工具。sub agent 的定位就是独立干活，不该动不动回头找用户拿主意，前面 `general` 的 prompt 里那句「没有人会回答你的提问，拿不准时按最合理的方式处理」就是配套的引导。
- `task_*` 系列工具。任务面板是主会话的 UI 概念，sub agent 不需要使用这些工具。
- `job_kill` 工具。sub agent 起的后台命令会在它任务结束时被统一清理，用不上中途手动终止。

最后一个问题：主 agent 怎么知道有哪些 agent 类型可用？靠动态 instructions 注入。，把当前注册的所有类型连同它们的 description  塞进去，注入的内容长这样：

```
run_agent 可用的 agent 类型：
- explore：只读的代码调查 agent：搜索、阅读代码来回答「X 在哪」「Y 是怎么实现的」这类问题，不做任何修改（可用工具：read_file, run_command）
- general：可读写文件、执行命令的通用 agent，适合写测试、修独立 bug 这类多步骤的独立子任务（可用工具：read_file, edit_file, write_file, run_command）
```

模型决定委派任务时，就是对着这份清单挑 `agent_type` 的，每个类型的 description 写清楚「什么时候用我」，模型才能挑得准。

不写死在工具描述里是因为我们允许用户自定义 sub agent，只有启动时才知道具体有哪些可用的 sub agent。

## 复用后台任务机制

sub agent 构造好了，怎么跑起来？其实它就是一个 `kind="agent"` 的后台 job。

先想清楚为什么一律放后台。sub agent 动辄跑几分钟，如果让 `run_agent` 工具原地等它结束，主 agent 这轮对话就被卡死，用户也只能等着，无法和主 agent 做其他交互。

而上一篇的通知机制已经解决了「结果怎么送回来」的问题：job 结束后，通知自然会把报告发送给主 agent。既然如此，前台等待就没有存在的必要了，后台执行 sub agent，主 agent 可以继续做些其他事情。

上一篇设计的 `Job` 有一个 `kind` 字段，现在有了第二种取值 `"agent"`；另外 agent 型 job 用 `a` 开头，比如 `a7k2mp9qx`，和 `b` 开头的 shell job 一眼区分开。

`Job` 本身只加了一个字段：

```
@dataclass
class Job:
    # ...上一篇的字段不变
    # agent 型 job 的最终报告，shell 型 job 不用（输出都在日志文件里）
    result: str | None = None
```

shell job 的成果是命令输出，已经落在日志文件里了；agent job 的成果是一段报告文本，直接挂在 job 上，等着通知机制来取。

创建 agent 型 job 的  是 `spawn_shell` 的姊妹方法：

```
async def spawn_agent(self, description: str, run) -> Job:
    job_id = _new_job_id("a")
    log_path = self._jobs_dir / f"{job_id}.log"
    log_path.touch()
    job = Job(id=job_id, kind="agent", description=description, log_path=log_path)
    task = asyncio.create_task(run(job))
    # shell job 终止是杀进程树，agent job 终止就是取消协程
    job.kill_func = task.cancel
    self._jobs[job_id] = job
    # watcher 盯着协程结束，更新 job 状态
    watcher = asyncio.create_task(self._watch_agent(job, task))
    self._watchers.add(watcher)
    watcher.add_done_callback(self._watchers.discard)
    return job
```

对比 `spawn_shell`，结构几乎一模一样，区别只在「创建的东西」变了：shell job 起的是操作系统进程，agent job 起的是一个 asyncio 协程。

终止方式也跟着变，上一篇 `kill_func` 设计成创建方注入的回调函数，这时候就显出好处了：shell job 注入的是终止进程树的操作系统调用，agent job 注入 `task.cancel` 取消协程，其他地方的代码一行都不用改。

参数里的 `run` 是真正干活的异步函数，它由 `run_agent` 工具传进来，里面调用的是 ，核心逻辑如下：

```
async def run_subagent(atype: AgentType, prompt: str, job: Job, parent_deps: AgentDeps) -> None:
    # sub agent 自带一份 job 注册表，它起的进程随它的生命周期清理
    sub_registry = JobRegistry(session_id=f"{parent_deps.job_registry.session_id}/{job.id}")
    # 从主会话 deps 派生：读文件状态隔离、job 注册表换成自己的，其余字段原样继承
    deps = dataclasses.replace(
        parent_deps,
        read_file_state=ReadFileState(),
        tasks_store=None,
        job_registry=sub_registry,
        subagent_job=job,
    )
    log = open(job.log_path, "a", encoding="utf-8")
    log.write(f"=== sub agent {job.id}（{atype.name}）===\nprompt: {prompt}\n\n")
    try:
        # 只传任务 prompt，不传对话历史，全新上下文
        async with atype.agent.iter(
            prompt, deps=deps,
            usage_limits=UsageLimits(request_limit=MAX_SUBAGENT_REQUESTS),
        ) as run:
            node = run.next_node
            # Agent 循环，直到得到任务结果
            while not isinstance(node, End):
                node = await run.next(node)
                # 把每一步（思考/工具调用/工具结果）写进日志文件
                ...
        
        # 记录任务结果
        job.result = run.result.output or "(sub agent 没有输出报告)"
        log.write(f"=== 最终报告 ===\n{job.result}\n")
    finally:
        log.close()
        sub_registry.shutdown()
```

几个关键点：

`agent.iter(prompt, ...)` 只传了任务 prompt，没传 message_history，「全新上下文」就是这么落地的。前面说的「报告是唯一出口」也在这里兑现：Agent 循环跑完后，`run.result.output` 就是 sub agent 最后输出的那段文本，存进 `job.result`。

节点驱动的写法和主 agent 的循环一样，只不过这里的目的是把每一步写进日志文件。`request_limit` 给 sub agent 的模型请求次数设了上限，万一它陷入死循环空转，跑到上限会被强行终止，避免无限烧 token。

`deps` 从主会话派生。`dataclasses.replace(parent_deps, ...)` 的语义是：把 `parent_deps` 复制一份，只把点名的字段换成新值，没点名的字段原样带过来。

这里点名换掉的是四个字段：文件状态管理 `read_file_state` 换成新的，sub agent 读过什么文件和主会话互不干扰；`tasks_store` 置空，和前面裁掉 `task_*` 工具相呼应；job 注册表 `job_registry` 换成 sub agent 自己的一份；`subagent_job` 记下它自己对应的 job，权限一节会用到。

注册表换成自己的一份，意味着 sub agent 也能用 `run_command` 的后台模式，它自己的后台命令跑完，完成通知同样会搭它下一次模型请求的车送到它面前。

注意 `deps` 会从主 Agent 继承 `deps.file_history`，它是 [rewind](https://labuladong.online/zh/ai-coding/coding-agent/rewind/) 那一篇引入的文件检查点，也就是说 sub agent 改文件时也会被追踪，`/rewind` 命令也能撤销 sub agent 的修改。

最后是通知机制， 只加了一行：job 带 `result` 的话，把报告放进 `<result>` 字段随通知附上：

```
# agent 型 job 会填 result（最终报告），直接随通知附上，主 agent 不必再读日志
result = f"<result>{job.result}</result>\n" if job.result else ""
```

通知的两条投递路径（下次请求追加通知结果、空闲时主动发送通知结果唤醒 Agent）、`/jobs` 面板、`job_kill` 工具、退出时清理任务等等逻辑，不需要任何改动就能直接覆盖 agent 型 job。这正是上一篇按 job 进行抽象的好处。

## run_agent 工具

相关的代码都写好后，只需要给 Agent 暴露一个工具就能用起来了。 的核心就这几行：

```
async def run_agent(
    ctx: RunContext[AgentDeps],
    description: str,
    prompt: str,
    agent_type: str = "general",
) -> str:
    """
    把任务委托给一个 sub agent，它在全新的隔离上下文里工作，只把最终报告交回给你。
    ...

    Args:
        ...
    """
    atype = subagents.get_agent_type(agent_type)
    if atype is None:
        available = ", ".join(t.name for t in subagents.list_agent_types())
        raise ModelRetry(f"agent 类型 {agent_type} 不存在，可用类型：{available}")

    registry = ctx.deps.job_registry
    job = await registry.spawn_agent(
        description,
        lambda job: subagents.run_subagent(atype, prompt, job, ctx.deps),
    )
    return _background_notice(job, f"sub agent 已在后台开始工作，job id: {job.id}，"
                                   "完成通知会在 <result> 字段附带它的最终报告")
```

创建 sub agent 后，立刻把 job id 返回给模型，这轮工具调用就结束了。返回文案本身就是对模型的引导，明确告诉它别原地等待、完成通知会带着报告来，模型看到这句话就会安心去干别的，或者直接结束 Agent 循环等待通知激活自己。

工具之外，system prompt 里也补了一段 ：

```
INSTRUCTIONS = (
    # ...
    "只要结论、不要过程的任务用 run_agent 交给 sub agent 去做："
    "探索性的代码搜索、独立性强的子任务、需要第二意见的代码审查。"
    "sub agent 从空白上下文开始工作，任务背景要在 prompt 里交代完整；"
    "它的报告只有你能看到，需要转述给用户。"
    "sub agent 一律在后台运行：派出后不要轮询等待，完成通知会附带报告，"
    "没有别的事就先结束本轮。相互独立的任务可以一次派出多个 sub agent 同时干活。"
    "一两次工具调用就能搞定的简单任务不要派 sub agent。\n"
    # ...
)
```

这段话交代了四件事：什么任务适合委派、prompt 要把背景交代完整（sub agent 对当前对话一无所知）、报告要转述（用户看不到 sub agent 的输出）、简单任务没必要用 sub agent（派 agent 有固定开销，一两次工具调用能搞定的活主 agent 自己干更快）。

引导里还有一句「可以一次派出多个」，因为 `run_agent` 是非阻塞的，建好后立即返回等通知就行了，所以模型可以一次性创建多个 sub agent 并发工作，它们完成任务后会依次通知主 agent。

pydantic-ai 默认的工具调用就是支持并发的，所以我们不需要为「并行调度」写任何代码：

## 权限审批怎么处理

[工具调用的权限检查](https://labuladong.online/zh/ai-coding/coding-agent/permission/) 建立过一条原则：会改动系统的操作要经过用户审批，sub agent 进来之后，这套体系要回答两个新问题：

第一个问题：派 agent 这个动作本身要审批吗？

我们的答案是不用。`run_agent` 进了免审批的只读白名单，因为它本身不改动任何东西，真正动系统的是 sub agent 后续的每一次工具调用，权限在那一层把关就够了。

这叫做权限下沉：审批不看「谁派的活」，只看「实际要干什么」。

第二个问题就麻烦一些：sub agent 的工具调用需要审批时，什么时候弹窗给用户看？

审批框最终肯定要弹给用户，麻烦在弹的时机上，因为 sub agent 在后台运行，它需要审批的那一刻是完全随机的：可能你正在输入框里打字，可能主 agent 正在给你干活，甚至主 agent 自己的审批框正开着。这时候直接弹窗，等于按 sub agent 的节奏随机打断你手头的事。

但也不能一刀切，默认拒绝 sub agent 的所有权限审批，否则 sub agent 连文件都写不了，等于废了。

Claude Code 的做法是让审批请求**冒泡**：需要审批的那一刻先不弹窗，sub agent 原地挂起，审批请求排进一个队列；等用户空闲下来，也就是主 agent 这轮干完了、输入框正等输入的时候，再把审批框弹出来。

就好比同事找你签字，不是直接冲进办公室把文件拍在你桌上，而是放进你的待办，等你有空时再处理。

举个具体例子：你让主 agent 派了个 sub agent 去补测试，接着又问了主 agent 一些其他问题，主 agent 正在跟你对话时，后台的 sub agent 走到了 `write_file`，需要审批。

此刻屏幕上什么都不会发生，审批请求安静地排在队列里，sub agent 挂起等待；等主 agent 把报错讲完、输入框回到你手里，审批框才弹出来，你看一眼、选个「允许」，sub agent 接着干活。

我们照这个思路实现。sub agent 专用的  分三层：

```
@sub_hooks.on.tool_execute
async def _check_sub_permission(ctx, *, call, tool_def, args, handler):
    # 第一层：规则能直接放行的（只读工具、bypass 模式等）照常放行
    if permissions.compute_decision(call.tool_name, args) == "allow":
        return await handler(args)
    # 第二层：auto 模式先交给 classifier 审查，决定放行或拒绝
    if permissions.state.mode == permissions.AUTO:
        verdict = await classifier.classify(ctx.messages, call.tool_name, args)
        if not verdict.get("error"):
            if not verdict["should_block"]:
                return await handler(args)
            return (f"安全检查拦截了这次 {call.tool_name} 调用，没有执行。"
                    f"拦截理由：{verdict['reason']}。不要尝试绕过拦截，"
                    "请换别的方式完成任务，或在最终报告里说明这一步没有做。")
    # 第三层：需要人工审批，排队冒泡给用户，挂起等待答复
    choice = await _request_user_approval(ctx.deps.subagent_job, call.tool_name, args)
    if choice == "always":
        permissions.state.session_allowed.add(call.tool_name)
    if choice in ("once", "always"):
        return await handler(args)
    return (
        f"用户拒绝了这次 {call.tool_name} 调用。"
        "请换不需要审批的方式完成任务，或在最终报告里说明这一步没有做。"
    )
```

前两层和主 agent 的权限关卡一致：规则直接放行的照常执行，[auto 模式](https://labuladong.online/zh/ai-coding/coding-agent/auto-mode/) 的 classifier 本来就是替用户做决定的自动审批官，不需要用户在场，sub agent 也可以使用它的自动审批。

第三层就是权限冒泡机制。sub agent 挂起的方式很简单，一个 `Future` 就够了：

```
@dataclass
class PendingApproval:
    job: Job
    tool_name: str
    args: dict
    # 答复通过 future 回填，挂起等待的 sub agent 由此恢复
    future: asyncio.Future

# 排队等用户答复的审批请求
PENDING_APPROVALS: list[PendingApproval] = []

async def _request_user_approval(job, tool_name, args) -> str:
    fut = asyncio.get_running_loop().create_future()
    PENDING_APPROVALS.append(PendingApproval(job, tool_name, args, fut))
    # await 一个没有结果的 future，sub agent 的这次工具调用就挂起了
    return await fut
```

`await fut` 会一直等到 `fut.set_result()` 被调用，sub agent 的整个 Agent 循环就停在这次工具调用上，不烧 token、不占资源，安静等待。

弹窗的时机交给主界面，`main.py` 里加一个 ，和上一篇的空闲唤醒是同一个套路：

```
async def watch_approvals():
    while True:
        await asyncio.sleep(0.5)
        # 用户空闲时才弹审批，不打断正在进行的对话
        if not repl.is_idle:
            continue
        req = subagents.pop_pending_approval()
        if req is None:
            continue
        # 用户进行选择
        choice = await permissions.prompt_approval(
            req.tool_name, req.args,
            requester=f"sub agent「{req.job.description}」（job {req.job.id}）请求：",
        )
        if not req.future.done():
            # 将用户选择设置为 feature 的 result
            # sub agent 收到用户的审批结果，就会继续工作
            req.future.set_result(choice)
```

它盯着审批队列，等主界面空闲时取出请求，弹出的就是主 agent 同款的审批 picker，只是问题前面多了一句「哪个 sub agent 在请求」：

用户选完，答案通过 `set_result` 回填进 future，挂起的 sub agent 立刻恢复执行。选「允许，且不再询问」进的是和主 agent 共享的命令白名单，后面 sub agent 再调这个工具，第一层规则就直接放行了。

最后看被拒绝的情况。拒绝不是抛异常，而是把拒绝原因作为工具结果回给 sub agent，这段文案同样是引导：换条不需要审批的路继续干，实在绕不开就在报告里说明哪一步没做。这样即使任务只完成了一部分，主 agent 和用户也能从报告里知道缺了什么，而不是得到一个莫名其妙的失败。

## 自定义 agent 类型

内置的 explore 和 general Agent 适合通用任务。如果某类任务有固定流程，可以把角色、工具范围和工作步骤写成一个 markdown 文件，定义自己的 Agent 类型。

自定义 Agent 放在当前工作目录的 `.my-claude-code/agents/` 下，一个文件定义一个 Agent。这一版只加载项目级定义，作用于当前项目。

比如定义一个代码审查 agent，`.my-claude-code/agents/reviewer.md`：

```
---
name: reviewer
description: 代码审查专家，只读检查代码质量
tools: read_file, run_command
---

你是一个代码审查专家，重点检查正确性、可读性和潜在 bug。

审查完输出一份问题清单，按严重程度排序。
```

frontmatter 里 `name` 和 `description` 必填，`description` 就是给主 agent 看的「什么时候用我」；`tools` 是逗号分隔的工具白名单，不写就默认给全集；正文就是这个 agent 的 system prompt。

实际的自定义 Agent 可以写复杂的 Prompt，清晰地描述工作流程，效果会比内置的 general agent 好很多。

在程序启动时扫描这个目录，逐个解析注册到可用的 agent 列表中。

加载完成后，自定义的 sub agent 和内置的 sub agent 完全平权：它会追加进前面看过的那份 ，随 system prompt 发给主 agent，模型可以在 `run_agent` 里指名调用，`/agents` 命令也能看到它：

## 总结

回顾一下这套 sub agent 机制的几个关键设计：

sub agent 的本质就是第二个 `Agent` 实例，让它成为「sub」的是三处配置：不传对话历史的全新上下文、完全替换的专属 system prompt、裁剪过的工具集。

`run_agent` 工具创建 sub agent 不会阻塞，几乎完全复用上一篇的后台任务机制：sub agent 作为 `kind="agent"` 的 job 进注册表，`kill_func` 从终止进程树换成取消协程，其他的代码完全不用动。

最终报告装在完成通知的 `<result>` 字段里送回主 agent，并行创建多个 sub agent 也不需要任何额外代码。

权限审批上，权限下沉到 sub agent 的每一次工具调用：auto 模式的 classifier 照常自动审批，需要人工审批的调用冒泡给用户，sub agent 暂停等待用户答复。

最后加上 `.my-claude-code/agents/` 自定义 agent，一套完整的 sub agent 机制就搞定了。
