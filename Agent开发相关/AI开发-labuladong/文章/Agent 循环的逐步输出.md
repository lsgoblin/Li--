> 原文：[https://labuladong.online/zh/ai-coding/coding-agent/realtime-output/](https://labuladong.online/zh/ai-coding/coding-agent/realtime-output/)

# Agent 循环的逐步输出

[Coding Agent 的命令系统](https://labuladong.online/zh/ai-coding/coding-agent/cli/) 那篇搭好了 CLI 的命令骨架，但体验上有个明显的问题：

`run_sync()` 要等整个 Agent 循环跑完，才把中间过程一次性打出来。等待期间终端没有任何反馈，你不知道 Agent 在想什么、做了什么，只能干等。

真正的 CLI 工具是实时显示的，模型一回复你就能看到 thinking，工具一执行你就能看到调了什么、返回了什么。

这篇来解决它，做法很简单：把 `run_sync()` 那一行展开成我们自己驱动的 Agent 循环，每执行完一步就立刻把结果打出来。

这样做不光是为了改善体验，把 SDK 封装好的循环拆开，我们才能看清它内部的节点流转机制，也才有机会在循环的任意位置插入自己的逻辑，比如后面要做的权限检查等新功能。

## 先跑起来看看

完整代码如下，你下载到本地后可以直接运行：

<div class="my-6" data-playground-id="realtime" data-project-container="true" data-project-slug="coding-agent-realtime"><div class="relative overflow-hidden rounded-lg border border-border bg-card" style="scroll-margin-top: var(--header-height, 64px);"><div class="flex min-h-10 items-center gap-1.5 bg-muted/30 px-2 py-1.5 select-none sm:gap-2 sm:px-4 sm:py-2"><svg aria-hidden="true" class="lucide lucide-folder-archive h-4 w-4 shrink-0 text-blue-500" fill="none" height="24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewbox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><circle cx="15" cy="19" r="2"></circle><path d="M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1"></path><path d="M15 11v-1"></path><path d="M15 17v-2"></path></svg><span class="min-w-0 flex-1 truncate text-xs sm:text-sm font-medium" title="Coding Agent 逐步输出完整项目">Coding Agent 逐步输出完整项目</span><div class="flex shrink-0 items-center gap-0.5 sm:gap-1"></div></div><div><div class="bg-background" style="height: 600px;"><div class="flex h-full overflow-hidden text-[14px]" data-project-file="main.py"><div class="flex h-full w-8 shrink-0 flex-col items-center gap-2 border-r border-border bg-card py-1.5"><span class="min-h-0 flex-1 truncate font-mono text-[11px] text-muted-foreground/60 [writing-mode:vertical-rl]" title="main.py">main.py</span></div><div class="flex-1 overflow-hidden"><div class="relative h-full group/editor"><div class="cm-theme h-full [&amp;_.cm-focused]:!outline-none"><div class="cm-editor ͼ1 ͼ2 ͼ4 ͼ2h ͼ16 ͼ2d ͼ26"><div aria-live="polite" class="cm-announced"></div><div class="cm-scroller" tabindex="-1"><div aria-hidden="true" class="cm-gutters" style="min-height: 2222.09px; position: sticky;"><div class="cm-gutter cm-lineNumbers"><div class="cm-gutterElement" style="height: 0px; visibility: hidden; pointer-events: none;">999</div><div class="cm-gutterElement cm-activeLineGutter" style="height: 19.5938px; margin-top: 4px;">1</div><div class="cm-gutterElement" style="height: 19.5938px;">2</div><div class="cm-gutterElement" style="height: 19.5938px;">3</div><div class="cm-gutterElement" style="height: 19.5938px;">4</div><div class="cm-gutterElement" style="height: 19.5938px;">5</div><div class="cm-gutterElement" style="height: 19.5938px;">6</div><div class="cm-gutterElement" style="height: 19.5938px;">7</div><div class="cm-gutterElement" style="height: 19.5938px;">8</div><div class="cm-gutterElement" style="height: 19.5938px;">9</div><div class="cm-gutterElement" style="height: 19.5938px;">10</div><div class="cm-gutterElement" style="height: 19.5938px;">11</div><div class="cm-gutterElement" style="height: 19.5938px;">12</div><div class="cm-gutterElement" style="height: 19.5938px;">13</div><div class="cm-gutterElement" style="height: 19.5938px;">14</div><div class="cm-gutterElement" style="height: 19.5938px;">15</div><div class="cm-gutterElement" style="height: 19.5938px;">16</div><div class="cm-gutterElement" style="height: 19.5938px;">17</div><div class="cm-gutterElement" style="height: 19.5938px;">18</div><div class="cm-gutterElement" style="height: 19.5938px;">19</div><div class="cm-gutterElement" style="height: 19.5938px;">20</div><div class="cm-gutterElement" style="height: 19.5938px;">21</div><div class="cm-gutterElement" style="height: 19.5938px;">22</div><div class="cm-gutterElement" style="height: 19.5938px;">23</div><div class="cm-gutterElement" style="height: 19.5938px;">24</div><div class="cm-gutterElement" style="height: 19.5938px;">25</div><div class="cm-gutterElement" style="height: 19.5938px;">26</div><div class="cm-gutterElement" style="height: 19.5938px;">27</div><div class="cm-gutterElement" style="height: 19.5938px;">28</div><div class="cm-gutterElement" style="height: 19.5938px;">29</div><div class="cm-gutterElement" style="height: 19.5938px;">30</div></div><div class="cm-gutter cm-foldGutter"><div class="cm-gutterElement" style="height: 0px; visibility: hidden; pointer-events: none;"><span title="Unfold line">›</span></div><div class="cm-gutterElement cm-activeLineGutter" style="height: 19.5938px; margin-top: 4px;"></div><div class="cm-gutterElement" style="height: 19.5938px; margin-top: 372.281px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 19.5938px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 19.5938px; margin-top: 58.7812px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 19.5938px; margin-top: 19.5938px;"><span title="Fold line">⌄</span></div></div></div><div aria-autocomplete="list" aria-multiline="true" aria-readonly="true" autocapitalize="off" autocorrect="off" class="cm-content" contenteditable="false" data-language="python" role="textbox" spellcheck="false" style="tab-size: 4;" translate="no"><div class="cm-activeLine cm-line"><span class="ͼ18">import</span> <span class="ͼ19">asyncio</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">prompt_toolkit</span> <span class="ͼ18">import</span> <span class="ͼ19">PromptSession</span></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">pydantic_ai</span> <span class="ͼ18">import</span> <span class="ͼ19">Agent</span></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">pydantic_graph</span> <span class="ͼ18">import</span> <span class="ͼ19">End</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">agent</span> <span class="ͼ18">import</span> <span class="ͼ19">agent</span><span class="ͼ1e">,</span> <span class="ͼ19">MODEL_NAME</span><span class="ͼ1e">,</span> <span class="ͼ19">api_call_log</span></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">ui</span><span class="ͼ1e">.</span><span class="ͼ19">commands</span> <span class="ͼ18">import</span> <span class="ͼ1e">(</span></div><div class="cm-line"> <span class="ͼ19">COMMANDS</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">SessionState</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">console</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">print_divider</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">print_part</span><span class="ͼ1e">,</span></div><div class="cm-line"> <span class="ͼ19">print_welcome_banner</span><span class="ͼ1e">,</span></div><div class="cm-line"><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1l"># PromptSession 比内置 input() 好用：支持左右移动光标编辑，还会记住本次运行的输入历史，上下方向键可以翻</span></div><div class="cm-line"><span class="ͼ19">prompt_session</span> <span class="ͼ1e">=</span> <span class="ͼ1c">PromptSession</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">def</span> <span class="ͼ1c">read_user_input</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">    打印上横线并读一行用户输入；回车后再补一条下横线，让输入在滚动历史里保持上下边界。返回 None 表示用户希望退出（Ctrl-C / Ctrl-D）。</span></div><div class="cm-line"><span class="ͼ1g">    """</span></div><div class="cm-line"> <span class="ͼ1c">print_divider</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">try</span>:</div><div class="cm-line"> <span class="ͼ19">user_input</span> <span class="ͼ1e">=</span> <span class="ͼ19">prompt_session</span><span class="ͼ1e">.</span><span class="ͼ1c">prompt</span><span class="ͼ1e">(</span><span class="ͼ1g">"❯ "</span><span class="ͼ1e">)</span><span class="ͼ1e">.</span><span class="ͼ1c">strip</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">except</span> <span class="ͼ1e">(</span><span class="ͼ19">EOFError</span><span class="ͼ1e">,</span> <span class="ͼ19">KeyboardInterrupt</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ1c">print</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">return</span> <span class="ͼ17">None</span></div><div class="cm-gap" style="height: 1626.28px;"></div></div><div aria-hidden="true" class="cm-layer cm-layer-above cm-cursorLayer" style="z-index: 150; animation-duration: 1200ms;"><div class="cm-cursor cm-cursor-primary" style="left: 47.8594px; top: 5px; height: 17px;"></div></div><div aria-hidden="true" class="cm-layer cm-selectionLayer" style="z-index: -2;"></div></div></div></div><div class="absolute right-2 top-2 flex flex-col gap-1 opacity-0 transition-opacity group-hover/editor:opacity-100 focus-within:opacity-100"></div></div></div></div></div></div></div></div>

把 [API Key](https://labuladong.online/zh/ai-coding/basics/api-and-apikey/) 配置好就能启动：

```
export API_KEY="你的 DeepSeek API Key"
python main.py
```

还是让 Agent 写斐波那契脚本并测试，对比一下和上一篇的区别：

上一篇的输出也是这些内容，但它们全是 Agent 循环跑完之后一次性打出来的。现在不一样了：每一步执行完就立刻出现在终端里。

模型回复了你就能看到 thinking 和 assistant，工具执行完你就能看到 tool_return，整个过程是实时显示的，更接近我们使用 Claude Code / Codex 的体验。

具体怎么做到的？SDK 提供了 `agent.iter()` 接口，让我们自己逐步驱动 Agent 循环，而不是 `run_sync()` 一口气跑完。

整个项目结构和上一篇完全一样，改动只在 `main.py`：

```
coding-agent-realtime/
├── agent/
│   ├── __init__.py    # 不变
│   ├── core.py        # 不变
│   ├── tools.py       # 不变
│   └── hooks.py       # 不变
├── ui/
│   ├── render.py      # 不变
│   └── commands.py    # 不变
└── main.py            # ← 唯一改动的文件
```

代码里会用到两个前置知识：async 语法和 SDK 的节点类型，先分别说一下。

## 关于 async/await

`agent.iter()` 是异步 API，代码里会出现 `async def`、`await`、`async with`、`asyncio.run()` 这些关键字。如果你不熟悉 Python 的异步编程，可以先看 [并发与异步编程基础](https://labuladong.online/zh/programming-language/py/concurrency/) 里的 asyncio 部分。

这篇文章里你只需要知道：

`async def` 定义异步函数，`await` 等待异步操作完成，`async with` 是异步版的 `with` 语句，`asyncio.run()` 是从同步代码启动异步函数的入口。

看到这些关键字不用慌，读代码时把 `async`/`await` 当作普通的函数调用来理解就行。

## `agent.iter()` 和节点类型

### 从 `run_sync` 到 `iter`

上一篇用的是 `run_sync()`，一行代码跑完整个 Agent 循环：

```
result = agent.run_sync(user_input, message_history=state.history)
# 循环跑完了，result 里有所有结果
print_agent_steps(result.new_messages())
```

循环内部发生的事（调模型、执行工具、再调模型...）全被封装了，你拿到 `result` 的时候一切都已经结束，只能事后回放。

`agent.iter()` 做的事和 `run_sync()` 完全一样，但它不替你一口气跑完，而是把循环的每一步暴露出来，让你自己驱动：

```
async with agent.iter(user_input, message_history=state.history) as run:
    # 拿到第一个节点
    node = run.next_node
    while not isinstance(node, End):
        # 执行当前节点，并拿到下一个
        node = await run.next(node)
        # 这里可以打印、可以干预、可以做任何事
```

`run.next_node` 拿到的第一个节点是 `UserPromptNode`，简单理解，他就是用户输入的 Prompt。如果需要，也可以在这个节点对用户 Prompt 做一些审查、修改等等，不过我们这里不在 `UserPromptNode` 做任何操作。

`run.next(node)` 每调一次，就执行当前节点并返回下一个。你在每次 `next()` 执行的前后都可以插入自定义逻辑，定制一些功能。

### 节点类型

SDK 把 Agent 循环拆成了四种节点：

<svg aria-roledescription="flowchart-v2" class="flowchart" id="mermaid-1-1791097052139" role="graphics-document document" style="max-width: 416.72265625px;" viewbox="0 0 416.72265625 502" width="100%" xmlns="http://www.w3.org/2000/svg"><g><marker class="marker flowchart-v2" id="mermaid-1-1791097052139_flowchart-v2-pointEnd" markerheight="8" markerunits="userSpaceOnUse" markerwidth="8" orient="auto" refx="5" refy="5" viewbox="0 0 10 10"><path class="arrowMarkerPath" d="M 0 0 L 10 5 L 0 10 z" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker class="marker flowchart-v2" id="mermaid-1-1791097052139_flowchart-v2-pointStart" markerheight="8" markerunits="userSpaceOnUse" markerwidth="8" orient="auto" refx="4.5" refy="5" viewbox="0 0 10 10"><path class="arrowMarkerPath" d="M 0 5 L 10 10 L 10 0 z" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker class="marker flowchart-v2" id="mermaid-1-1791097052139_flowchart-v2-circleEnd" markerheight="11" markerunits="userSpaceOnUse" markerwidth="11" orient="auto" refx="11" refy="5" viewbox="0 0 10 10"><circle class="arrowMarkerPath" cx="5" cy="5" r="5" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker class="marker flowchart-v2" id="mermaid-1-1791097052139_flowchart-v2-circleStart" markerheight="11" markerunits="userSpaceOnUse" markerwidth="11" orient="auto" refx="-1" refy="5" viewbox="0 0 10 10"><circle class="arrowMarkerPath" cx="5" cy="5" r="5" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker class="marker cross flowchart-v2" id="mermaid-1-1791097052139_flowchart-v2-crossEnd" markerheight="11" markerunits="userSpaceOnUse" markerwidth="11" orient="auto" refx="12" refy="5.2" viewbox="0 0 11 11"><path class="arrowMarkerPath" d="M 1,1 l 9,9 M 10,1 l -9,9" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker class="marker cross flowchart-v2" id="mermaid-1-1791097052139_flowchart-v2-crossStart" markerheight="11" markerunits="userSpaceOnUse" markerwidth="11" orient="auto" refx="-1" refy="5.2" viewbox="0 0 11 11"><path class="arrowMarkerPath" d="M 1,1 l 9,9 M 10,1 l -9,9" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M172.223,86L172.223,90.167C172.223,94.333,172.223,102.667,172.223,110.333C172.223,118,172.223,125,172.223,128.5L172.223,132" data-edge="true" data-et="edge" data-id="L_UP_MR_0" data-points="W3sieCI6MTcyLjIyMjY1NjI1LCJ5Ijo4Nn0seyJ4IjoxNzIuMjIyNjU2MjUsInkiOjExMX0seyJ4IjoxNzIuMjIyNjU2MjUsInkiOjEzNn1d" id="L_UP_MR_0" marker-end="url(#mermaid-1-1791097052139_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M226.874,214L235.515,220.167C244.157,226.333,261.44,238.667,270.081,250.333C278.723,262,278.723,273,278.723,278.5L278.723,284" data-edge="true" data-et="edge" data-id="L_MR_CT_0" data-points="W3sieCI6MjI2Ljg3Mzk3MjAzOTQ3MzcsInkiOjIxNH0seyJ4IjoyNzguNzIyNjU2MjUsInkiOjI1MX0seyJ4IjoyNzguNzIyNjU2MjUsInkiOjI4OH1d" id="L_MR_CT_0" marker-end="url(#mermaid-1-1791097052139_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M234.477,366L227.481,372.167C220.485,378.333,206.492,390.667,189.806,402.657C173.119,414.647,153.739,426.293,144.049,432.116L134.358,437.94" data-edge="true" data-et="edge" data-id="L_CT_Exec_0" data-points="W3sieCI6MjM0LjQ3NjgxOTQ5MDEzMTYsInkiOjM2Nn0seyJ4IjoxOTIuNSwieSI6NDAzfSx7IngiOjEzMC45Mjk2ODc1LCJ5Ijo0NDB9XQ==" id="L_CT_Exec_0" marker-end="url(#mermaid-1-1791097052139_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M73.344,440L70.453,433.833C67.563,427.667,61.781,415.333,58.891,396.5C56,377.667,56,352.333,56,327C56,301.667,56,276.333,64.872,257.865C73.745,239.396,91.49,227.793,100.362,221.991L109.234,216.189" data-edge="true" data-et="edge" data-id="L_Exec_MR_0" data-points="W3sieCI6NzMuMzQzNzUsInkiOjQ0MH0seyJ4Ijo1NiwieSI6NDAzfSx7IngiOjU2LCJ5IjozMjd9LHsieCI6NTYsInkiOjI1MX0seyJ4IjoxMTIuNTgyMDgyNjQ4MDI2MzIsInkiOjIxNH1d" id="L_Exec_MR_0" marker-end="url(#mermaid-1-1791097052139_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M304.381,366L308.438,372.167C312.495,378.333,320.609,390.667,324.666,402.333C328.723,414,328.723,425,328.723,430.5L328.723,436" data-edge="true" data-et="edge" data-id="L_CT_End__0" data-points="W3sieCI6MzA0LjM4MDU1MDk4Njg0MjEsInkiOjM2Nn0seyJ4IjozMjguNzIyNjU2MjUsInkiOjQwM30seyJ4IjozMjguNzIyNjU2MjUsInkiOjQ0MH1d" id="L_CT_End__0" marker-end="url(#mermaid-1-1791097052139_flowchart-v2-pointEnd)" style=";"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_UP_MR_0" transform="translate(0, 0)"><foreignobject height="0" width="0"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"></span></div></foreignobject></g></g><g class="edgeLabel" transform="translate(278.72265625, 251)"><g class="label" data-id="L_MR_CT_0" transform="translate(-32, -12)"><foreignobject height="24" width="64"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"><p>模型回复</p></span></div></foreignobject></g></g><g class="edgeLabel" transform="translate(192.5, 403)"><g class="label" data-id="L_CT_Exec_0" transform="translate(-40, -12)"><foreignobject height="24" width="80"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"><p>有工具调用</p></span></div></foreignobject></g></g><g class="edgeLabel" transform="translate(56, 327)"><g class="label" data-id="L_Exec_MR_0" transform="translate(-48, -12)"><foreignobject height="24" width="96"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"><p>工具返回结果</p></span></div></foreignobject></g></g><g class="edgeLabel" transform="translate(328.72265625, 403)"><g class="label" data-id="L_CT_End__0" transform="translate(-40, -12)"><foreignobject height="24" width="80"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"><p>无工具调用</p></span></div></foreignobject></g></g></g><g class="nodes"><g class="node default" id="flowchart-UP-0" transform="translate(172.22265625, 47)"><rect class="basic label-container" height="78" style="" width="260" x="-130" y="-39"></rect><g class="label" style="" transform="translate(-100, -24)"><rect></rect><foreignobject height="48" width="200"><div style="display: table; white-space: break-spaces; line-height: 1.5; max-width: 200px; text-align: center; width: 200px;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>UserPromptNode\n(组装用户输入)</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-MR-1" transform="translate(172.22265625, 175)"><rect class="basic label-container" height="78" style="" width="260" x="-130" y="-39"></rect><g class="label" style="" transform="translate(-100, -24)"><rect></rect><foreignobject height="48" width="200"><div style="display: table; white-space: break-spaces; line-height: 1.5; max-width: 200px; text-align: center; width: 200px;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>ModelRequestNode\n(调模型)</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-CT-3" transform="translate(278.72265625, 327)"><rect class="basic label-container" height="78" style="" width="260" x="-130" y="-39"></rect><g class="label" style="" transform="translate(-100, -24)"><rect></rect><foreignobject height="48" width="200"><div style="display: table; white-space: break-spaces; line-height: 1.5; max-width: 200px; text-align: center; width: 200px;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>CallToolsNode\n(检查回复)</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-Exec-5" transform="translate(86, 467)"><rect class="basic label-container" height="54" style="" width="156" x="-78" y="-27"></rect><g class="label" style="" transform="translate(-48, -12)"><rect></rect><foreignobject height="24" width="96"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>执行工具函数</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-End_-9" transform="translate(328.72265625, 467)"><rect class="basic label-container" height="54" style="" width="88.890625" x="-44.4453125" y="-27"></rect><g class="label" style="" transform="translate(-14.4453125, -12)"><rect></rect><foreignobject height="24" width="28.890625"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>End</p></span></div></foreignobject></g></g></g></g></g></svg>

**`UserPromptNode`**：起点，把用户输入组装成消息。只在循环开头出现一次。

**`ModelRequestNode`**：调模型。执行这个节点就是发一次 LLM API 请求，等模型回复。

**`CallToolsNode`**：处理模型回复。如果回复里包含工具调用就执行工具，如果不包含就直接走向结束。不管模型有没有调工具，这个节点都会出现。

**`End`**：循环结束的标记。

`UserPromptNode` 只出现一次，之后就是 `ModelRequestNode` 和 `CallToolsNode` 交替，每一对对应上一篇 `/api-detail` 里看到的一次 API 调用。

斐波那契那个例子里循环转了三圈：第一圈调了 `write_file`，第二圈调了 `run_command`，第三圈模型给出最终回答，`CallToolsNode` 检测到没有工具调用，走向 `End`。

### 节点上的数据

每个节点执行完之后，下一个节点身上就带着执行结果：

- `CallToolsNode` 上有 `model_response` 属性，存着模型的回复（thinking、text、tool-call 这些 parts 的值）
- `ModelRequestNode` 上有 `request` 属性，里面的 `parts` 包含工具返回值（tool-return）

**所以，如果想要实时打印 Agent 的工作过程，只需要每次 `run.next()` 拿到新节点后，根据节点的类型从对应的属性里读数据，打印出来就行**。

## 代码改动

整个改动只在 `main.py`，关键就是展开上一篇的这一行：

```
result = agent.run_sync(user_input, message_history=state.history)
```

用 `agent.iter()` 替代，：

```
async def run_agent_loop(user_input, state):
    api_call_log.clear()

    async with agent.iter(user_input, message_history=state.history) as run:
        node = run.next_node

        while not isinstance(node, End):
            node = await run.next(node)

            if Agent.is_call_tools_node(node):
                for part in node.model_response.parts:
                    print_part(part)

            elif Agent.is_model_request_node(node):
                for part in node.request.parts:
                    if part.part_kind == "tool-return":
                        print_part(part)
```

while 循环里就做两件事：

`run.next(node)` 执行当前节点拿到下一个，然后看新节点是什么类型。Pydantic AI 提供了 `Agent.is_call_tools_node()` 和 `Agent.is_model_request_node()` 这两个公开的静态方法来判断类型，不需要 import 内部模块。

`CallToolsNode` 说明模型刚回复完，从 `model_response.parts` 里；`ModelRequestNode` 说明工具刚执行完，从 `request.parts` 里找 tool-return 打出来。

你可以自己跑一下代码，改造后的代码已经能实时显示 Agent 的工作过程了。

## 最后总结

这一篇的改动量很小，核心思路就是：`run_sync()` 是把整个 Agent 循环交给 SDK 一口气跑完，`agent.iter()` 是把控制权拿回来，自己逐步驱动。

循环本身没变，还是「调模型 -> 执行工具 -> 再调模型」的往复，只是从密封的黑盒变成了你能观察、能干预的白盒。

具体用哪个，取决于你的使用场景。如果是类似 Claude Code 这样的编程 Agent，需要实时显示出模型的每一步决策，用 `agent.iter()` 更合适，因为用户可能希望看到 Agent 的每一步工作过程，可能需要随时打断 Agent 纠正方向。

但如果你只关心 Agent 的最终产出，不关系过程，可以使用 `run_sync()` 的封装。

实时输出只是一个简单的应用，后面我们还会在 Agent 循环中做更多事情，比如在工具执行前插入权限检查等等，之后的教程会逐步介绍如何实现。
