> 原文：[https://labuladong.online/zh/ai-coding/coding-agent/error-handling/](https://labuladong.online/zh/ai-coding/coding-agent/error-handling/)

# Agent 的错误处理与重试

[Agent 循环的逐步输出](https://labuladong.online/zh/ai-coding/coding-agent/realtime-output/) 那篇把 `run_sync()` 拆成了手动驱动的 Agent 循环，实现了实时输出。

但目前的代码有一个致命的问题：**遇到错误就直接崩溃**。API Key 填错了、网络断了、工具执行中报错，程序都会崩溃退出，只能重新启动从头开始对话。

这篇来解决 Agent 的错误处理，做法并不复杂，主要是在三个层面加上错误处理：

- API 请求层添加自动重试
- 工具执行层添加两道防线避免崩溃
- 主循环作为最后的安全网，永不异常退出

## 先跑起来看看

完整代码如下，你下载到本地后可以直接运行：

<div class="my-6" data-playground-id="error-handling" data-project-container="true" data-project-slug="coding-agent-error-handling"><div class="relative overflow-hidden rounded-lg border border-border bg-card" style="scroll-margin-top: var(--header-height, 64px);"><div class="flex min-h-10 items-center gap-1.5 bg-muted/30 px-2 py-1.5 select-none sm:gap-2 sm:px-4 sm:py-2"><svg aria-hidden="true" class="lucide lucide-folder-archive h-4 w-4 shrink-0 text-blue-500" fill="none" height="24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewbox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><circle cx="15" cy="19" r="2"></circle><path d="M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1"></path><path d="M15 11v-1"></path><path d="M15 17v-2"></path></svg><span class="min-w-0 flex-1 truncate text-xs sm:text-sm font-medium" title="Coding Agent 错误处理完整项目">Coding Agent 错误处理完整项目</span><div class="flex shrink-0 items-center gap-0.5 sm:gap-1"></div></div><div><div class="bg-background" style="height: 600px;"><div class="flex h-full overflow-hidden text-[14px]" data-project-file="main.py"><div class="flex h-full w-8 shrink-0 flex-col items-center gap-2 border-r border-border bg-card py-1.5"><span class="min-h-0 flex-1 truncate font-mono text-[11px] text-muted-foreground/60 [writing-mode:vertical-rl]" title="main.py">main.py</span></div><div class="flex-1 overflow-hidden"><div class="relative h-full group/editor"><div class="cm-theme h-full [&amp;_.cm-focused]:!outline-none"><div class="cm-editor ͼ1 ͼ2 ͼ4 ͼ2m ͼ16 ͼ2i ͼ26"><div aria-live="polite" class="cm-announced"></div><div class="cm-scroller" tabindex="-1"><div aria-hidden="true" class="cm-gutters" style="min-height: 2320.06px; position: sticky;"><div class="cm-gutter cm-lineNumbers"><div class="cm-gutterElement" style="height: 0px; visibility: hidden; pointer-events: none;">999</div><div class="cm-gutterElement cm-activeLineGutter" style="height: 19.5938px; margin-top: 4px;">1</div><div class="cm-gutterElement" style="height: 19.5938px;">2</div><div class="cm-gutterElement" style="height: 19.5938px;">3</div><div class="cm-gutterElement" style="height: 19.5938px;">4</div><div class="cm-gutterElement" style="height: 19.5938px;">5</div><div class="cm-gutterElement" style="height: 19.5938px;">6</div><div class="cm-gutterElement" style="height: 19.5938px;">7</div><div class="cm-gutterElement" style="height: 19.5938px;">8</div><div class="cm-gutterElement" style="height: 19.5938px;">9</div><div class="cm-gutterElement" style="height: 19.5938px;">10</div><div class="cm-gutterElement" style="height: 19.5938px;">11</div><div class="cm-gutterElement" style="height: 19.5938px;">12</div><div class="cm-gutterElement" style="height: 19.5938px;">13</div><div class="cm-gutterElement" style="height: 19.5938px;">14</div><div class="cm-gutterElement" style="height: 19.5938px;">15</div><div class="cm-gutterElement" style="height: 19.5938px;">16</div><div class="cm-gutterElement" style="height: 19.5938px;">17</div><div class="cm-gutterElement" style="height: 19.5938px;">18</div><div class="cm-gutterElement" style="height: 19.5938px;">19</div><div class="cm-gutterElement" style="height: 19.5938px;">20</div><div class="cm-gutterElement" style="height: 19.5938px;">21</div><div class="cm-gutterElement" style="height: 19.5938px;">22</div><div class="cm-gutterElement" style="height: 19.5938px;">23</div><div class="cm-gutterElement" style="height: 19.5938px;">24</div><div class="cm-gutterElement" style="height: 19.5938px;">25</div><div class="cm-gutterElement" style="height: 19.5938px;">26</div><div class="cm-gutterElement" style="height: 19.5938px;">27</div><div class="cm-gutterElement" style="height: 19.5938px;">28</div><div class="cm-gutterElement" style="height: 19.5938px;">29</div><div class="cm-gutterElement" style="height: 19.5938px;">30</div><div class="cm-gutterElement" style="height: 19.5938px;">31</div><div class="cm-gutterElement" style="height: 19.5938px;">32</div><div class="cm-gutterElement" style="height: 19.5938px;">33</div></div><div class="cm-gutter cm-foldGutter"><div class="cm-gutterElement" style="height: 0px; visibility: hidden; pointer-events: none;"><span title="Unfold line">›</span></div><div class="cm-gutterElement cm-activeLineGutter" style="height: 19.5938px; margin-top: 4px;"></div><div class="cm-gutterElement" style="height: 19.5938px; margin-top: 372.281px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 19.5938px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 19.5938px; margin-top: 58.7812px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 19.5938px; margin-top: 19.5938px;"><span title="Fold line">⌄</span></div></div></div><div aria-autocomplete="list" aria-multiline="true" aria-readonly="true" autocapitalize="off" autocorrect="off" class="cm-content" contenteditable="false" data-language="python" role="textbox" spellcheck="false" style="tab-size: 4;" translate="no"><div class="cm-activeLine cm-line"><span class="ͼ18">import</span> <span class="ͼ19">asyncio</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">prompt_toolkit</span> <span class="ͼ18">import</span> <span class="ͼ19">PromptSession</span></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">pydantic_ai</span> <span class="ͼ18">import</span> <span class="ͼ19">Agent</span></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">pydantic_graph</span> <span class="ͼ18">import</span> <span class="ͼ19">End</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">agent</span> <span class="ͼ18">import</span> <span class="ͼ19">agent</span><span class="ͼ1e">,</span> <span class="ͼ19">MODEL_NAME</span><span class="ͼ1e">,</span> <span class="ͼ19">api_call_log</span></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">ui</span><span class="ͼ1e">.</span><span class="ͼ19">commands</span> <span class="ͼ18">import</span> <span class="ͼ1e">(</span></div><div class="cm-line"> <span class="ͼ19">COMMANDS</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">SessionState</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">console</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">print_divider</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">print_part</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">print_welcome_banner</span><span class="ͼ1e">,</span></div><div class="cm-line"><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1l"># PromptSession 比内置 input() 好用：支持左右移动光标编辑，还会记住本次运行的输入历史，上下方向键可以翻</span></div><div class="cm-line"><span class="ͼ19">prompt_session</span> <span class="ͼ1e">=</span> <span class="ͼ1c">PromptSession</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">def</span> <span class="ͼ1c">read_user_input</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">    打印上横线并读一行用户输入；回车后再补一条下横线，让输入在滚动历史里保持上下边界。返回 None 表示用户希望退出（Ctrl-C / Ctrl-D）。</span></div><div class="cm-line"><span class="ͼ1g">    """</span></div><div class="cm-line"> <span class="ͼ1c">print_divider</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">try</span>:</div><div class="cm-line"> <span class="ͼ19">user_input</span> <span class="ͼ1e">=</span> <span class="ͼ19">prompt_session</span><span class="ͼ1e">.</span><span class="ͼ1c">prompt</span><span class="ͼ1e">(</span><span class="ͼ1g">"❯ "</span><span class="ͼ1e">)</span><span class="ͼ1e">.</span><span class="ͼ1c">strip</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">except</span> <span class="ͼ1e">(</span><span class="ͼ19">EOFError</span><span class="ͼ1e">,</span> <span class="ͼ19">KeyboardInterrupt</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ1c">print</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ17">None</span></div><div class="cm-line"> <span class="ͼ1c">print_divider</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ19">user_input</span></div><div class="cm-line"><br/></div><div class="cm-gap" style="height: 1665.47px;"></div></div><div aria-hidden="true" class="cm-layer cm-layer-above cm-cursorLayer" style="z-index: 150; animation-duration: 1200ms;"><div class="cm-cursor cm-cursor-primary" style="left: 47.8594px; top: 5px; height: 17px;"></div></div><div aria-hidden="true" class="cm-layer cm-selectionLayer" style="z-index: -2;"></div></div></div></div><div class="absolute right-2 top-2 flex flex-col gap-1 opacity-0 transition-opacity group-hover/editor:opacity-100 focus-within:opacity-100"></div></div></div></div></div></div></div></div>

把 [API Key](https://labuladong.online/zh/ai-coding/basics/api-and-apikey/) 配置好就能启动：

```
export API_KEY="你的 DeepSeek API Key"
python main.py
```

先看几个错误场景的表现。如果 API Key 填错了：

打印了醒目的红色错误提示，没有崩溃，直接回到了提示符等你输入。

如果遇到服务器 5xx 错误：

自动等待后重试，重试成功就继续正常工作，用户几乎无感。

如果工具执行出错，比如读取一个不存在的文件：

工具失败的信息回到了模型那里（`tool_retry` 那行），模型据此如实回应，没有崩溃，也不用人工干预。

整个项目结构和上一篇一样，改动集中在 `hooks.py`、`tools.py` 和 `main.py`：

```
coding-agent-error-handling/
├── agent/
│   ├── __init__.py    # 不变
│   ├── core.py        # 不变
│   ├── tools.py       # ← 对于可以纠正的错误，抛 ModelRetry 让模型重试
│   └── hooks.py       # ← API 重试 + 未知错误兜底
├── ui/
│   ├── render.py      # 不变
│   └── commands.py    # 不变
└── main.py            # ← 外层兜底，避免程序崩溃
```

## 错误码的处理方式

要做错误处理，先看 SDK 会抛哪些异常。Pydantic AI 把模型调用过程中的错误分成了几类：

```
AgentRunError            # 基类
├── ModelAPIError        # 网络/连接错误（DNS 解析失败、连接超时等）
│   └── ModelHTTPError   # HTTP 4xx/5xx 错误（带 status_code 和 body）
└── UnexpectedModelBehavior  # 模型返回了意料之外的内容
```

`ModelHTTPError` 是最常见的，它对应 HTTP 层面的错误响应。`status_code` 告诉你具体是什么错误：401 是认证失败，429 是请求频率过高，500/502/503 是服务器出了问题。

5xx 的错误码大概率是临时性的，可以自动重试几次。4xx 一般是权限不足等配置上的错误，重试也没用，直接返回给用户查看。

`ModelAPIError` 覆盖更底层的网络问题，比如 DNS 解析失败、TCP 连接超时、SSL 握手失败这些。请求根本没发出去，自然也没有 HTTP 状态码，这种也可能是短暂的网络波动，可以自动重试。

SDK 内部会把底层 httpx 库抛出的异常转成这些类型，你在 hook 里 catch 到的已经是 SDK 包装好的异常，不需要自己去处理 httpx 的原始错误。

## 环境错误和模型行为错误

动手之前，先把错误分成两类，因为它们的处理方式正好相反。

**环境错误**指网络断了、被限速了、服务器挂了，这些跟模型本身无关，同样的请求再发一次可能就好了。处理策略是自动重试，不必让模型知道。

**模型行为错误**指模型给的工具参数有问题，比如想把文件写到一个不存在的目录。这种得把错误反馈给模型，让它换个参数再来。

环境错误在 API 请求层用 `model_request` hook 做透明重试，模型行为错误在工具层用 `ModelRetry` 把错误送回模型。`model_request` hook 包裹整个模型请求，给你一个 `handler` 函数，你可以在里面自己写 for 循环 + try/except + sleep 来重试。

## API 层的错误处理

核心改动在 `hooks.py`，新增一个 ：

```
MAX_RETRIES = 3

@hooks.on.model_request
async def _retry_on_error(ctx, *, request_context, handler):
    for attempt in range(MAX_RETRIES + 1):
        try:
            return await handler(request_context)
        except ModelHTTPError as e:
            # http 错误，根据错误码进行判断

            if e.status_code < 500:
                # 4xx 的错误，不重试直接报错
                raise
            if attempt >= MAX_RETRIES:
                console.print(f"[bold red]✗ HTTP {e.status_code}，重试 {MAX_RETRIES} 次后仍失败[/]")
                raise

            # 指数退避算法
            wait = 2 ** attempt
            console.print(
                f"[bold yellow]⟳ HTTP {e.status_code}，{wait}s 后重试 "
                f"({attempt + 1}/{MAX_RETRIES})...[/]"
            )
            await asyncio.sleep(wait)

        except ModelAPIError:
            # dns 等网络不通的错误，自动重试
            if attempt >= MAX_RETRIES:
                console.print(f"[bold red]✗ 网络连接失败，重试 {MAX_RETRIES} 次后仍无法连接[/]")
                raise

            # 指数退避算法
            wait = 2 ** attempt
            console.print(
                f"[bold yellow]⟳ 网络连接失败，{wait}s 后重试 "
                f"({attempt + 1}/{MAX_RETRIES})...[/]"
            )
            await asyncio.sleep(wait)
```

`handler(request_context)` 就是真正调模型的那一步。我们用 for 循环包裹它，try 一次，失败了根据错误类型决定重试还是放弃。

错误分类的逻辑：5xx 是服务器临时故障，指数退避后重试；4xx 是客户端侧的问题（Key 错了、权限不足），重试也不会好转，直接 raise 让外层显示错误；`ModelAPIError` 是网络层面的问题（DNS、连接超时等），等一等重试。

指数退避是一种常见的重试策略，每次重试的等待时间成倍增加。这里用的是 `2 ** attempt`，三次重试分别等 1 秒、2 秒、4 秒。

这个策略的好处是两头兼顾：如果只是短暂的网络抖动，第一次 1 秒后重试就能快速恢复；如果服务器真的出了问题需要时间修复，后续的等待间隔会越来越长，不会给服务器造成额外的压力。

重试次数多的话，一般还会给等待时间设个上限，比如 `min(2 ** attempt, 30)`，免得 `attempt` 大了等待时间指数爆炸。这里只重试 3 次、最多等 4 秒，就没必要加这个上限了。

正因为重试发生在 `model_request` hook 内部，重试 3 次最终成功后，`api_call_log` 里也只有一条记录，对外完全透明。

## 工具层的错误处理

上一篇的工具函数错误处理很不完整，`write_file` 完全没有 try/except，目录不存在就直接抛 `FileNotFoundError`。SDK 默认的处理方式是把这个异常原样向上抛，整个进程就崩了。

### 工具自己处理已知错误

工具执行出错分两种情况。一种是模型换个参数就能解决的，比如写到了不存在的目录、没有写权限，用 `ModelRetry` 把错误抛回给模型，让它自己改。另一种是重试也没用的，比如磁盘满了，直接 `return` 错误信息让模型知道就行。

```
from pydantic_ai.exceptions import ModelRetry

def write_file(path: str, content: str) -> str:
    try:
        with open(path, "w", encoding="utf-8") as f:
            f.write(content)
        return f"已写入 {path}"
    except FileNotFoundError:
        # 换个已存在的目录就能成功，交给模型重试
        raise ModelRetry(f"目录不存在，无法写入 {path}，请换一个已存在的目录")
    except PermissionError:
        raise ModelRetry(f"没有权限写入 {path}，请换一个可写的路径")
    except OSError as e:
        # 磁盘已满之类，重试也白搭，直接当结果返回
        return f"错误：写入 {path} 失败 ({e})"
```

：路径写错、读到目录这种抛 `ModelRetry`，文件是二进制读不了就 `return`。`run_command` 则全部 `return`，因为命令的报错（退出码非零、超时）是给模型看的结果，不该让它把同一条命令再跑一遍。

`ModelRetry` 和 `return` 的区别值得说清楚。

`raise ModelRetry` 会让 SDK 往对话历史里插一条重试消息（`RetryPromptPart`），明确告诉模型「这次失败了，按提示改」，而且 SDK 替你管着重试次数，超过上限会抛 `UnexpectedModelBehavior`，不会让模型对着同一个错误无限打转。

`return` 错误字符串就不一样了，这次调用在 SDK 眼里是成功返回的，要不要重试全靠模型读懂文本语义去判断，没有次数兜底。所以能纠正的错误，优先用 `ModelRetry`。

### hook 捕获未知异常

已知错误可以在工具函数里逐个 catch，但总有意料之外的异常。SDK 提供了 ，在工具函数抛出任何未捕获的异常时触发：

```
@hooks.on.tool_execute_error
async def _handle_tool_error(ctx, *, call, tool_def, args, error):
    console.print(f"[bold red]✗ 工具 {call.tool_name} 出错：{error}[/]")
    return f"工具执行出错：{type(error).__name__}: {error}"
```

这个 hook 的关键在于**返回值而不是抛异常**。返回一个字符串，SDK 就把它当作工具的正常返回值放进对话历史，模型看到错误信息后自行决定怎么补救。如果不注册这个 hook，SDK 的默认行为是 `raise error`，异常直接穿透到主循环。

两道防线的分工很清楚：工具函数自己处理的是已知错误，能纠正的抛 `ModelRetry` 让模型重试，不能纠正的 `return` 错误信息，针对性更强（「目录不存在」比「FileNotFoundError」对模型更有帮助）；hook 兜的是没预料到的异常，保证无论发生什么，进程都不会崩。

注意第一道防线抛的 `ModelRetry` 不会被第二道的 hook 拦截。`ModelRetry` 是 SDK 的控制流异常，会被单独接住去走重试流程，只有其它的未知异常才会落到 `tool_execute_error` hook 里，两者各管各的。

## 主循环的安全网

`main.py` 里的 `asyncio.run()` 外面 ：

```
try:
    asyncio.run(run_agent_loop(user_input, state))
except KeyboardInterrupt:
    console.print("\n[bold yellow]已中断[/]\n")
except Exception as e:
    console.print(f"\n[bold red]✗ {type(e).__name__}: {e}[/]\n")
```

API 层的重试 hook 会处理大部分错误，但总有极端情况会逃逸出来：重试 3 次后仍然失败、或者出现了意料之外的异常类型。这层 try/except 确保无论发生什么，程序都能打印一条错误信息，然后回到提示符等待下一条输入。

用户可能已经积累了好几轮对话的上下文，一个临时的网络抖动就让程序退出，体验是不可接受的。

## 最后总结

这篇的改动不多，但搭起了三层错误处理的结构：`model_request` hook 在 Agent 循环内部自动重试环境错误，工具层的两道防线（自身处理 + hook 兜底）让工具异常不会导致进程崩溃，主循环的 try/except 作为最后的安全网。

核心的设计思路是区分环境错误和模型行为错误：

- 环境错误（网络、限速、服务器故障）用透明重试，不该往对话历史里塞东西
- 模型行为错误（工具参数错了、写到不存在的目录）则相反，得用 `ModelRetry` 把错误送进上下文，模型看到反馈才能自我纠正

下一篇来做聊天记录的持久化，把对话历史存成本地的 jsonl 文件，再加上 `/resume` 命令，让你随时能把之前的会话捞回来接着聊。
