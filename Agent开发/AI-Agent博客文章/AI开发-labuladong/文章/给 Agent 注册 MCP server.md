> 原文：[https://labuladong.online/zh/ai-coding/coding-agent/mcp/](https://labuladong.online/zh/ai-coding/coding-agent/mcp/)

# 给 Agent 注册 MCP server

前面 [动手开发 MCP 工具](https://labuladong.online/zh/ai-coding/basics/mcp-tool/) 里，我们亲手写了一个 GitHub server，还写了一段客户端代码把它接到模型上：起子进程、握手、拉工具列表、转发调用，每一步都是手写的。

那段代码能跑，但有个明显的问题：server 的启动命令是硬编码在代码里的。想换一个 server，或者同时接两个 server，都得改代码。

而 Claude Code 的用法是这样的：你往项目根目录的 `.mcp.json` 里加几行配置，重启就能用，一行代码都不用碰。装工具像装 App，这才是 MCP「生态」该有的样子。

这一篇就给我们的 My Claude Code 补上这套机制：自动读取 `.mcp.json` 完成注册，启动时连接所有 server，再加一个 `/mcp` 命令查看它们的状态。

## 先跑起来看看

完整代码如下，下载到本地可以直接运行：

<div class="my-6" data-playground-id="mcp" data-project-container="true" data-project-slug="coding-agent-mcp"><div class="relative overflow-hidden rounded-lg border border-border bg-card" style="scroll-margin-top: var(--header-height, 64px);"><div class="flex min-h-10 items-center gap-1.5 bg-muted/30 px-2 py-1.5 select-none sm:gap-2 sm:px-4 sm:py-2"><svg aria-hidden="true" class="lucide lucide-folder-archive h-4 w-4 shrink-0 text-blue-500" fill="none" height="24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewbox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><circle cx="15" cy="19" r="2"></circle><path d="M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1"></path><path d="M15 11v-1"></path><path d="M15 17v-2"></path></svg><span class="min-w-0 flex-1 truncate text-xs sm:text-sm font-medium" title="my-claude-code MCP 完整项目">my-claude-code MCP 完整项目</span><div class="flex shrink-0 items-center gap-0.5 sm:gap-1"></div></div><div><div class="bg-background" style="height: 600px;"><div class="flex h-full overflow-hidden text-[14px]" data-project-file="mcp_servers.py"><div class="flex h-full w-8 shrink-0 flex-col items-center gap-2 border-r border-border bg-card py-1.5"><span class="min-h-0 flex-1 truncate font-mono text-[11px] text-muted-foreground/60 [writing-mode:vertical-rl]" title="mcp_servers.py">mcp_servers.py</span></div><div class="flex-1 overflow-hidden"><div class="relative h-full group/editor"><div class="cm-theme h-full [&amp;_.cm-focused]:!outline-none"><div class="cm-editor ͼ1 ͼ2 ͼ4 ͼ4a ͼ16 ͼ46 ͼ26"><div aria-live="polite" class="cm-announced"></div><div class="cm-scroller" tabindex="-1"><div aria-hidden="true" class="cm-gutters" style="min-height: 2653.16px; position: sticky;"><div class="cm-gutter cm-lineNumbers"><div class="cm-gutterElement" style="height: 0px; visibility: hidden; pointer-events: none;">999</div><div class="cm-gutterElement cm-activeLineGutter" style="height: 19.5938px; margin-top: 4px;">1</div><div class="cm-gutterElement" style="height: 19.5938px;">2</div><div class="cm-gutterElement" style="height: 19.5938px;">3</div><div class="cm-gutterElement" style="height: 19.5938px;">4</div><div class="cm-gutterElement" style="height: 19.5938px;">5</div><div class="cm-gutterElement" style="height: 19.5938px;">6</div><div class="cm-gutterElement" style="height: 19.5938px;">7</div><div class="cm-gutterElement" style="height: 19.5938px;">8</div><div class="cm-gutterElement" style="height: 19.5938px;">9</div><div class="cm-gutterElement" style="height: 19.5938px;">10</div><div class="cm-gutterElement" style="height: 19.5938px;">11</div><div class="cm-gutterElement" style="height: 19.5938px;">12</div><div class="cm-gutterElement" style="height: 19.5938px;">13</div><div class="cm-gutterElement" style="height: 19.5938px;">14</div><div class="cm-gutterElement" style="height: 19.5938px;">15</div><div class="cm-gutterElement" style="height: 19.5938px;">16</div><div class="cm-gutterElement" style="height: 19.5938px;">17</div><div class="cm-gutterElement" style="height: 19.5938px;">18</div><div class="cm-gutterElement" style="height: 19.5938px;">19</div><div class="cm-gutterElement" style="height: 19.5938px;">20</div><div class="cm-gutterElement" style="height: 19.5938px;">21</div><div class="cm-gutterElement" style="height: 19.5938px;">22</div><div class="cm-gutterElement" style="height: 19.5938px;">23</div><div class="cm-gutterElement" style="height: 19.5938px;">24</div><div class="cm-gutterElement" style="height: 19.5938px;">25</div><div class="cm-gutterElement" style="height: 19.5938px;">26</div><div class="cm-gutterElement" style="height: 19.5938px;">27</div><div class="cm-gutterElement" style="height: 19.5938px;">28</div><div class="cm-gutterElement" style="height: 19.5938px;">29</div><div class="cm-gutterElement" style="height: 19.5938px;">30</div><div class="cm-gutterElement" style="height: 19.5938px;">31</div><div class="cm-gutterElement" style="height: 19.5938px;">32</div></div><div class="cm-gutter cm-foldGutter"><div class="cm-gutterElement" style="height: 0px; visibility: hidden; pointer-events: none;"><span title="Unfold line">›</span></div><div class="cm-gutterElement cm-activeLineGutter" style="height: 19.5938px; margin-top: 4px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 19.5938px; margin-top: 333.094px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 19.5938px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 19.5938px; margin-top: 78.375px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 19.5938px; margin-top: 78.375px;"><span title="Fold line">⌄</span></div><div class="cm-gutterElement" style="height: 19.5938px;"><span title="Fold line">⌄</span></div></div></div><div aria-autocomplete="list" aria-multiline="true" aria-readonly="true" autocapitalize="off" autocorrect="off" class="cm-content" contenteditable="false" data-language="python" role="textbox" spellcheck="false" style="tab-size: 4;" translate="no"><div class="cm-activeLine cm-line"><span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">MCP server 注册表：从 .mcp.json 读取 server 配置，启动时建立连接，把连上的 server 作为 toolsets 交给 Agent。</span></div><div class="cm-line"><span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ18">import</span> <span class="ͼ19">asyncio</span></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">contextlib</span> <span class="ͼ18">import</span> <span class="ͼ19">AsyncExitStack</span><span class="ͼ1e">,</span> <span class="ͼ19">asynccontextmanager</span></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">dataclasses</span> <span class="ͼ18">import</span> <span class="ͼ19">dataclass</span><span class="ͼ1e">,</span> <span class="ͼ19">field</span></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">pathlib</span> <span class="ͼ18">import</span> <span class="ͼ19">Path</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">mcp</span><span class="ͼ1e">.</span><span class="ͼ19">client</span><span class="ͼ1e">.</span><span class="ͼ19">stdio</span> <span class="ͼ18">import</span> <span class="ͼ19">StdioServerParameters</span><span class="ͼ1e">,</span> <span class="ͼ19">stdio_client</span></div><div class="cm-line"><span class="ͼ17">from</span> <span class="ͼ19">pydantic_ai</span><span class="ͼ1e">.</span><span class="ͼ19">mcp</span> <span class="ͼ18">import</span> <span class="ͼ19">MCPServer</span><span class="ͼ1e">,</span> <span class="ͼ19">MCPServerStdio</span><span class="ͼ1e">,</span> <span class="ͼ19">load_mcp_servers</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ1l"># 用户级 + 项目级两份配置，同名时项目级优先</span></div><div class="cm-line"><span class="ͼ19">USER_CONFIG</span> <span class="ͼ1e">=</span> <span class="ͼ19">Path</span><span class="ͼ1e">.</span><span class="ͼ1c">home</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span> <span class="ͼ1e">/</span> <span class="ͼ1g">".my-claude-code"</span> <span class="ͼ1e">/</span> <span class="ͼ1g">"mcp.json"</span></div><div class="cm-line"><span class="ͼ19">PROJECT_CONFIG</span> <span class="ͼ1e">=</span> <span class="ͼ1c">Path</span><span class="ͼ1e">(</span><span class="ͼ1g">".mcp.json"</span><span class="ͼ1e">)</span></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ19">LOG_DIR</span> <span class="ͼ1e">=</span> <span class="ͼ19">Path</span><span class="ͼ1e">.</span><span class="ͼ1c">home</span><span class="ͼ1e">(</span><span class="ͼ1e">)</span> <span class="ͼ1e">/</span> <span class="ͼ1g">".my-claude-code"</span> <span class="ͼ1e">/</span> <span class="ͼ1g">"mcp-logs"</span></div><div class="cm-line"><br/></div><div class="cm-line"><br/></div><div class="cm-line"><span class="ͼ17">class</span> <span class="ͼ1b">QuietStdioServer</span><span class="ͼ1e">(</span><span class="ͼ19">MCPServerStdio</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ1g">"""</span></div><div class="cm-line"><span class="ͼ1g">    把 server 子进程的 stderr 重定向到日志文件，不污染终端 UI。</span></div><div class="cm-line"><span class="ͼ1g">    """</span></div><div class="cm-line"><br/></div><div class="cm-line"> <span class="ͼ1l">@</span><span class="ͼ19">asynccontextmanager</span></div><div class="cm-line"> <span class="ͼ17">async</span> <span class="ͼ17">def</span> <span class="ͼ1c">client_streams</span><span class="ͼ1e">(</span><span class="ͼ19">self</span><span class="ͼ1e">)</span>:</div><div class="cm-line"> <span class="ͼ19">params</span> <span class="ͼ1e">=</span> <span class="ͼ1c">StdioServerParameters</span><span class="ͼ1e">(</span></div><div class="cm-line"> <span class="ͼ19">command</span><span class="ͼ1e">=</span><span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">command</span><span class="ͼ1e">,</span> <span class="ͼ19">args</span><span class="ͼ1e">=</span><span class="ͼ1c">list</span><span class="ͼ1e">(</span><span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">args</span><span class="ͼ1e">)</span><span class="ͼ1e">,</span> <span class="ͼ19">env</span><span class="ͼ1e">=</span><span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">env</span><span class="ͼ1e">,</span> <span class="ͼ19">cwd</span><span class="ͼ1e">=</span><span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">cwd</span></div><div class="cm-line"> <span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ19">LOG_DIR</span><span class="ͼ1e">.</span><span class="ͼ1c">mkdir</span><span class="ͼ1e">(</span><span class="ͼ19">parents</span><span class="ͼ1e">=</span><span class="ͼ17">True</span><span class="ͼ1e">,</span> <span class="ͼ19">exist_ok</span><span class="ͼ1e">=</span><span class="ͼ17">True</span><span class="ͼ1e">)</span></div><div class="cm-line"> <span class="ͼ18">with</span> <span class="ͼ1c">open</span><span class="ͼ1e">(</span><span class="ͼ19">LOG_DIR</span> <span class="ͼ1e">/</span> <span class="ͼ1g">f"</span><span class="ͼ1e">{</span><span class="ͼ19">self</span><span class="ͼ1e">.</span><span class="ͼ19">id</span><span class="ͼ1e">}</span><span class="ͼ1g">.log"</span><span class="ͼ1e">,</span> <span class="ͼ1g">"a"</span><span class="ͼ1e">)</span> <span class="ͼ17">as</span> <span class="ͼ19">errlog</span>:</div><div class="cm-line"> <span class="ͼ17">async</span> <span class="ͼ18">with</span> <span class="ͼ1c">stdio_client</span><span class="ͼ1e">(</span><span class="ͼ19">server</span><span class="ͼ1e">=</span><span class="ͼ19">params</span><span class="ͼ1e">,</span> <span class="ͼ19">errlog</span><span class="ͼ1e">=</span><span class="ͼ19">errlog</span><span class="ͼ1e">)</span> <span class="ͼ17">as</span> <span class="ͼ19">streams</span>:</div><div class="cm-line"> <span class="ͼ18">yield</span> <span class="ͼ19">streams</span></div><div class="cm-gap" style="height: 2018.16px;"></div></div><div aria-hidden="true" class="cm-layer cm-layer-above cm-cursorLayer" style="z-index: 150; animation-duration: 1200ms;"><div class="cm-cursor cm-cursor-primary" style="left: 47.8594px; top: 5px; height: 17px;"></div></div><div aria-hidden="true" class="cm-layer cm-selectionLayer" style="z-index: -2;"></div></div></div></div><div class="absolute right-2 top-2 flex flex-col gap-1 opacity-0 transition-opacity group-hover/editor:opacity-100 focus-within:opacity-100"></div></div></div></div></div></div></div></div>

依赖和前面的项目一样，配好 [API Key](https://labuladong.online/zh/ai-coding/basics/api-and-apikey/) 就能启动。启动之前，先在项目根目录放一个 `.mcp.json`：

```
{
  "mcpServers": {
    "context7": {
      "url": "https://mcp.context7.com/mcp"
    }
  }
}
```

[context7](https://context7.com) 是一个免费的文档查询 server，能查各大开源库的最新官方文档，很多人用它来解决「模型训练数据过时」的问题。它是远程 server，配置里只需要一个 url。

然后正常启动，你会看到多出来一行连接提示，用 `/mcp` 命令看看细节：

server 提供了两个工具，一个把库名解析成文档 ID，一个用 ID 查文档。注意工具名带着 `mcp__context7__` 前缀，这个前缀是我们加的，用来区分不同 server 的同名工具。

现在直接让 Agent 干活，问一个训练数据里容易过时的问题：

整个流程和内置工具完全一样：模型思考、调工具、弹审批、拿结果，只是这次的工具来自一个远程 server。

注意第一次调用弹出了审批列表，这正是 [工具调用的权限检查](https://labuladong.online/zh/ai-coding/coding-agent/permission/) 那套机制在起作用，本文一行权限代码都没写。

为了实现 MCP 注册，这次新增和修改了这些代码：

```
coding-agent-mcp/
├── .mcp.json             # ← 新增：MCP server 配置文件
├── mcp_servers.py        # ← 新增：读配置、连接 server、记录状态
├── main.py               # ← 改动：启动时连接、把工具交给 Agent、退出时断开
└── ui/
    └── commands.py       # ← 改动：新增 /mcp 命令
```

## 读取配置，连上 server

先看配置文件的格式。`.mcp.json` 顶层是一个 `mcpServers` 字典，key 是你给 server 起的名字，value 是它的连接方式：

```
{
  "mcpServers": {
    "context7": {
      "url": "https://mcp.context7.com/mcp"
    },
    "github": {
      "command": "uv",
      "args": ["--directory", "${GITHUB_MCP_DIR}", "run", "server.py"]
    }
  }
}
```

[动手开发 MCP 工具](https://labuladong.online/zh/ai-coding/basics/mcp-tool/) 里讲过 MCP 的两种传输方式，配置的判别依据就是有没有 `url` 字段：有 `url` 就是远程 server，走 HTTP 连过去；没有就是本地 server，用 `command` 加 `args` 起一个子进程，走 stdio 通信。

上面 `github` 那条配的就是我们之前亲手写的 GitHub server，路径里的 `${GITHUB_MCP_DIR}` 是环境变量引用，解析配置时会展开成实际值。API Key 之类的敏感信息也可以这样注入，不用写死在配置文件里。写成 `${GITHUB_MCP_DIR:-/path/to/github-mcp}` 还能给个默认值，否则变量没定义时解析直接报错。

这个格式和 Claude Code 的 `.mcp.json` 是同款，而且不用自己写解析代码，pydantic-ai 内置了 MCP 客户端，一个 `load_mcp_servers()` 函数直接把配置文件变成一组 server 对象：

```
from pydantic_ai.mcp import load_mcp_servers

servers = load_mcp_servers(".mcp.json")
```

返回的每个 server 对象都实现了 MCP 客户端的完整协议：握手、列工具、转发调用。我们在 [动手开发 MCP 工具](https://labuladong.online/zh/ai-coding/basics/mcp-tool/) 里手写的那些代码，现在全部由它代劳。

### 两级配置，就近覆盖

只认项目根目录一份配置还不够。有些工具是跟着项目走的，比如某个项目专用的数据库查询 server，配置应该进仓库和团队共享；有些工具是跟着人走的，比如你个人习惯用的文档查询工具，走到哪个项目都想带着。

所以配置分两级：项目级 `.mcp.json` 放在项目根目录，用户级 `mcp.json` 放在 `~/.my-claude-code/` 下面。Claude Code 划得更细，有 local、project、user 好几级作用域，我们简化成两级，规则是一样的：**范围越小优先级越高**，同名 server 项目级覆盖用户级。

实现就是按「先用户级、后项目级」的顺序读文件，往同一个字典里合并，如果出现同名的 server，后写入的自然覆盖先写入的。

这段代码在  里：

```
USER_CONFIG = Path.home() / ".my-claude-code" / "mcp.json"
PROJECT_CONFIG = Path(".mcp.json")

def load_servers() -> None:
    merged = {}
    for config_path in (USER_CONFIG, PROJECT_CONFIG):
        if config_path.is_file():
            for server in load_mcp_servers(config_path):
                merged[server.id] = server

    # 合并结果统一登记进模块级的 RECORDS 列表
    RECORDS.clear()
    for server in merged.values():
        RECORDS.append(ServerRecord(server=server, transport=_transport(server)))
```

`server.id` 就是配置里的 key（比如 `context7`），拿它当合并的依据。合并的结果没有存在局部变量里，而是登记进了模块级的 `RECORDS` 列表，它就是整个模块的中心数据结构：后面的启动连接、`/mcp` 命令、给 Agent 递工具，全都从这个列表里取 server。

### 启动时连接

配置解析完，得真正连上 server 才能用。连接的时机放在启动时：banner 打完、输入框出现之前，把配置里的所有 server 一口气连好。

先看 `RECORDS` 里每一项的结构。刚才 `load_servers` 往里存的 ，就是把 server 对象和它的连接状态包在一起的记录，这也是 `/mcp` 命令的数据来源：

```
@dataclass
class ServerRecord:
    server: MCPServer
    transport: str = ""
    # pending / connected / failed
    status: str = "pending"
    error: str = ""
    tool_names: list = field(default_factory=list)
```

连接逻辑在  里，几个 server 并发去连，连上的立刻拉一份工具列表缓存下来：

```
async def startup() -> str:
    load_servers()
    await asyncio.gather(*(_connect(record) for record in RECORDS))
    # ...拼一行连接摘要返回给 main 打印...

async def _connect(record: ServerRecord) -> None:
    try:
        await _stack.enter_async_context(record.server)
        tools = await record.server.list_tools()
        record.tool_names = [
            f"{record.server.tool_prefix}_{tool.name}" for tool in tools
        ]
        record.status = "connected"
    except Exception as e:
        record.status = "failed"
        record.error = f"{type(e).__name__}: {e}"
```

这段代码有三个设计点。

第一，**并发连接**。本地 server 要起子进程，远程 server 要走网络握手，一个个串行连，启动时间就是所有 server 耗时相加，`asyncio.gather` 让它们同时连，总耗时取最慢的那个。连好之后 `startup` 拼一行连接摘要返回给 `main.py` 打印，就是你在开头看到的那行「已连接 MCP server」提示。

第二，**单个失败不拖累整体**。某个 server 连不上（命令写错了、网络不通），只把错误记进 `ServerRecord`，其余 server 照常工作，程序正常启动。比如把前面 `github` 那条也加进配置，但路径指向一个不存在的目录，`/mcp` 里就能看到它的失败原因，context7 不受影响：

`/mcp` 的实现很简单，就是遍历 `RECORDS` 把缓存的状态打印出来，感兴趣可以看 。

第三，**连接全程保活**。server 对象是异步上下文管理器，进场时建立连接，退场时断开。我们用一个模块级的 `AsyncExitStack` 把所有连接压进去，启动时进场，整个进程存活期间连接一直开着，退出时统一退场断开。这样每一轮 Agent 循环用的都是同一批现成连接，不用反复握手。

## 把工具交给 Agent

server 连上了，工具怎么进 Agent 循环？先看 `mcp_servers.py` 里的 ：

```
def active_toolsets() -> list[MCPServer]:
    return [record.server for record in RECORDS if record.status == "connected"]
```

就是从 `RECORDS` 里把连接成功的那些 server 对象挑出来。注意它返回的就是 server 对象本身，也就是从配置解析出来、又在 `startup` 里连接好的那批对象。

这批对象可以直接交给 Agent。因为 pydantic-ai 把「一组工具」抽象成了 **toolset**，而一个连接好的 MCP server 就是一个现成的 toolset。

所以接线只有一行，`main.py` 的 `run_agent_loop` 里给 ：

```
async with agent.iter(
    user_input, message_history=state.history, deps=deps,
    toolsets=mcp_servers.active_toolsets(),
) as run:
```

看到这你可能会问：那 `read_file`、`run_command` 这些内置工具是在哪注册的？怎么没走 `toolsets` 参数？

它们注册得更早，在 `agent/core.py` 的时候就通过 `tools` 参数交出去了：

```
agent = Agent(
    model,
    instructions=INSTRUCTIONS,
    # 内置工具在这里注册
    tools=TOOLS,
    deps_type=AgentDeps,
    capabilities=[hooks],
)
```

pydantic-ai 拿到 `TOOLS` 这一串函数后，在内部同样是打包成一个 toolset。所以两者的区别只在于**注册的时机**：内置工具写死在代码里，构造 Agent 时就定了；MCP server 是用户配出来的，得先连上才知道有哪些，所以放到 Agent 运行时动态传入。

真正跑起来时，pydantic-ai 把构造时的内置 toolset 和运行时传进来的 MCP toolset 合并成一个大的工具集，之后就一视同仁了：每个 server 的工具列表被翻译成模型能看懂的 tool schema，和 `read_file`、`run_command` 拼在一起发给模型。

**在模型眼里，MCP 工具和内置工具没有任何区别**，都是工具清单里的一项，该调就调。模型发起调用后，pydantic-ai 认出这个工具属于哪个 toolset，把请求转发给对应的 server，拿到结果回填。

### 工具重名怎么办

多个 server 一起接进来，有个绕不开的问题：工具重名。你接了两个 server，一个提供 GitHub 搜索，一个提供本地文档搜索，俩工具都叫 `search`。模型是按名字发起调用的，两个 `search` 摆在面前，调谁？

Claude Code 的方案是给每个 MCP 工具起全限定名：`mcp__<server 名>__<工具名>`。比如你在 Claude Code 里用过的 MCP 工具都长这样：`mcp__context7__resolve-library-id`。名字里带着 server 名，天然不会撞车，还能一眼看出工具的来源。

我们照搬这个方案。pydantic-ai 给每个 server 提供了 `tool_prefix` 属性，设置之后，这个 server 的所有工具名都会带上 `前缀_` 再交给模型。所以在 `load_servers` 合并完配置后，给每个 server ：

```
for server in merged.values():
    # 尾下划线拼出 mcp__<server>__<tool> 全限定名
    server.tool_prefix = f"mcp__{server.id}_"
```

前缀本身以下划线结尾，pydantic-ai 拼接时再补一个下划线，正好凑出 `mcp__context7__resolve-library-id` 这样的双下划线格式。

关键在于这个改名是**对称**的：列工具时把前缀拼上去，模型发起调用时再把前缀剥掉，转发给 server 的还是原始工具名。server 完全感知不到自己被改了名，两边都不用做任何适配。

### server 自带的说明书

MCP 协议里还有个容易被忽略的字段：server 在初始化握手时可以返回一段 `instructions`，说明这批工具适合干什么、什么时候该用。[动手开发 MCP 工具](https://labuladong.online/zh/ai-coding/basics/mcp-tool/) 里我们写 GitHub server 时就声明过：

```
mcp = FastMCP(
    "github",
    instructions=(
        "提供 GitHub 仓库相关的查询能力，"
        "可以按关键词搜索仓库，也可以查询指定仓库的详细信息。"
        "用户问 GitHub 项目相关的事情时优先调用我，不需要去浏览器查询。"
    ),
)
```

光有工具名和参数定义，模型有时候摸不准使用姿势，这段说明书就是 server 作者留给模型的使用指南。

Claude Code 会把所有已连接 server 的 instructions 汇总成一段「MCP Server Instructions」注入上下文，我们用 pydantic-ai 的 也可以做同样的事，在 `load_servers` 里给每个 server 打开即可：

```
    server.include_instructions = True
```

开了之后，server 的 instructions 会自动拼进 system prompt，模型的思考过程里就会根据 system prompt 来决定调哪个工具。

## 权限审批自动生效

回头看开头的测试，当模型第一次调 `mcp__context7__resolve-library-id` 时，弹出了和内置工具一模一样的审批列表。而实现 MCP 注册的全过程，`permissions.py` 一行代码都没改。审批是怎么自动生效的？

回忆 [工具调用的权限检查](https://labuladong.online/zh/ai-coding/coding-agent/permission/) 的设计：权限检查是一个 ，挂在**所有工具调用的必经之路**上。任何工具执行前都要先过这个关卡：

```
@hooks.on.tool_execute
async def _check_permission(ctx, *, call, tool_def, args, handler):
    decision = permissions.compute_decision(call.tool_name, args)
    if decision == "allow":
        return await handler(args)
    # ask 弹审批列表，deny 把拒绝原因回填给模型...
```

MCP toolset 也是 toolset，它的工具调用同样会流经这个 hook。`compute_decision` 按工具名查规则：`mcp__context7__resolve-library-id` 不在只读工具白名单里，落进默认分支，返回 `"ask"`，于是弹出审批。

这个默认行为还恰好是对的。MCP server 是第三方代码，它的工具会做什么、有没有副作用，Agent 无从判断，默认弹审批让用户把关，正是最稳妥的策略。Claude Code 也是同样的行为：MCP 工具默认需要用户批准。

权限篇的其他机制也全部自动适用：审批时选「允许，且本会话不再询问」，这个 MCP 工具的全限定名会被记进会话白名单，后续调用直接放行；选「拒绝」，拒绝原因会作为工具结果回填，模型停下来等你发话；auto 模式下，MCP 工具的调用也会先交给 LLM 审查员判定。

这就是把机制做在正确位置的红利。当初权限检查如果是在每个工具函数里各写一段，今天接入 MCP 就得挨个补；做在所有工具的必经之路上，新的工具来源接进来，安全机制直接白送。

## 总结

这一篇的代码量不大，因为脏活累活都让协议和框架干了，我们做的是 host 侧的工程化整合：

配置层面，`.mcp.json` 用「有没有 url」区分远程和本地两种传输，用户级和项目级两份配置就近覆盖，改配置就能装卸工具，不用碰代码。

连接层面，启动时并发连接所有 server，单个失败不拖累其他 server 加载，`/mcp` 命令随时查看状态和工具清单。

工具层面，每个 server 的工具加上 `mcp__<server>__<tool>` 全限定名防止重名，一个 `toolsets` 参数把它们送进 Agent 循环，server 的 instructions 顺带注入 system prompt。

权限层面什么都不用做，MCP 工具会自动落进「默认审批」的分支。

至此，My Claude Code 正式接上了 MCP 生态：任何人写的 server，几行配置就能变成你 Agent 的新能力！
