> 原文：[https://labuladong.online/zh/ai-coding/basics/mcp-tool/](https://labuladong.online/zh/ai-coding/basics/mcp-tool/)

# 动手开发 MCP 工具

> 一句话总结 MCP 把工具做成独立运行的服务，任何支持 MCP 的 Agent 都能按统一的协议调用。自己本地用的小工具直接写脚本就够了，要把工具提供给别人用，尤其涉及 Token 这类凭证时，才值得用 MCP。

[实现编程 Agent](https://labuladong.online/zh/ai-coding/basics/coding-agent/) 里我们给 Agent 装了三个工具：读文件、写文件、执行命令。工具的定义方式很直接，一段 JSON 描述参数格式，一个 Python 函数实现逻辑，Agent 就能用了。

这种方式足够简单，但你有没有想过一个问题：如果你想把自己的工具给别人用呢？

## MCP 的使用场景

MCP 全称 Model Context Protocol（模型上下文协议），听起来挺唬人，但本质就是一套标准化的工具接口协议。

在用它之前，先想清楚你的场景。如果你只是自己本地开发，想让 Claude Code 调一个脚本查个东西、跑个命令，那直接写个 Python 脚本就行了。

Claude Code 本身就能执行命令、读写文件，你写个脚本让它用 `run_command` 调用，几分钟搞定，完全没必要引入 MCP。

MCP 真正有价值的场景是**把工具变成标准化的服务**，适合多人使用、需要集中管控的场景，举两个例子：

**GitHub 私有仓库查询**：假设你有一批私有仓库，团队成员想通过 AI 助手搜代码。你不可能把 Token 给每个人，但可以部署一个 MCP Server，Token 存在服务端，大家在自己的 AI 客户端（Claude Code、Cursor 等）里配一个地址就能查，接触不到 Token。

**公司内部文档系统**：公司想让所有员工都能通过 AI 助手查内部文档，写个查询脚本分发给大家当然也能用，但每个人都得装脚本，更新了还得确保所有人同步，想做权限控制（不同部门看不同文档）也很难。

MCP Server 就没这些问题，因为它本身就是个 Server 嘛，所有人配一个 URL 就能用，也容易做不同用户的权限隔离。

你加了新功能或者修改了已有的接口，大家那边自动就更新了，因为 MCP client 每次连接 MCP server 都会**动态获取**最新的工具列表和参数定义，用户无感知。

所以 MCP 的核心价值在于集中维护、标准通用：

敏感信息留在服务端，调用者不需要关心服务端内部的实现；只需要在 MCP Server 端维护一份工具代码，所有支持 MCP 协议的 AI 客户端都能直接用，不用为不同的客户端单独适配，而且更新即时生效。

接下来我们就动手写一个简单 MCP Server 和 MCP client，并且把它接入到你喜欢的 AI 编辑器中。

## MCP 的架构

MCP 采用 Client-Server 架构。你可以把它想象成 USB 接口：不管你的设备是键盘、鼠标还是硬盘，只要都用 USB 接口，插上电脑就能用。

**Server** 是你要写的东西：封装工具逻辑和认证信息，对外暴露标准化的接口。

**Client** 是 AI 客户端：Claude Code、Claude Desktop、Cursor 这些工具都内置了 MCP Client，能自动发现和调用 Server 提供的工具。

假设我们要实现一个搜索 GitHub 仓库的工具 `search_repos`（后面会写具体代码），来对比一下本地调用和 MCP 调用的区别。

如果按 [实现编程 Agent](https://labuladong.online/zh/ai-coding/basics/coding-agent/) 里的方式，`search_repos` 就是 Agent 进程内的一个本地函数，调用时直接执行，没有任何网络通信：

![原文示意图](../原文/资源/88530d70ae23a655faec.svg)

MCP 的流程几乎一模一样，唯一的区别是工具不在本地了，而是跑在独立的 Server 进程里：

![原文示意图](../原文/资源/f09c2d7e684761c7e34c.svg)

两张图的流程完全一样，唯一的差异就是右边那个方框：从「本地函数」变成了「MCP Server」。

本质上就是**本地调用变远程调用**，代价是多了一层进程间或网络通信，换来的是工具和客户端的解耦：同一个 MCP Server，Claude Code 能用，Cursor 也能用，自己写的 Agent 也能用。

MCP Server 可以提供多种能力，最核心的三种是：**Tools**（工具，让模型调用函数）、**Resources**（资源，让模型读取数据）、**Prompts**（提示词模板）。最常用的是 Tools，本文只关注它。

### 协议流程

上面的图展示的是一次完整的用户交互，但 Client 和 Server 之间其实还有一个前置步骤：**工具发现**。

Client 第一次连接 Server 时，会先发一个 `tools/list` 请求，Server 把自己所有工具的名称、描述、参数定义全部返回。Client 拿到这份清单后，就知道这个 Server 能做什么了，然后把工具信息提供给 LLM，让模型在需要的时候调用。

完整的协议流程分三步：

![原文示意图](../原文/资源/8eb1f73bbf97d818772a.svg)

第一步是关键：工具的参数类型、描述信息都是 Client 从 Server **动态拉取**的，不是写死在客户端代码里的。

这就是开头提到的「集中维护」优势的底层机制：Server 端改了工具定义（比如给 `search_repos` 加一个 `language` 过滤参数），Client 下次连接自动拿到新的参数列表，使用者不需要做任何事情。

第三步的变更通知也说一下：如果 Server 在运行过程中动态增删了工具，它会主动推送一个通知，Client 收到后重新拉取工具清单。不过大多数场景下，工具列表在 Server 启动后就是固定的，这一步不常用到。

## 动手写一个 MCP Server

来实现上面说的场景：一个 GitHub 仓库查询服务，提供两个工具：

- `search_repos`：按关键词搜索仓库
- `get_repo_info`：获取指定仓库的详细信息

Token 存在 Server 端，调用者只能通过工具查数据，接触不到 Token。

### 环境准备

MCP 官方推荐用 `uv` 来管理 Python 项目。`uv` 是一个现代化的 Python 包管理工具，可以通过 `curl -LsSf https://astral.sh/uv/install.sh | sh` 安装。用它创建项目并安装依赖：

```
uv init github-mcp
cd github-mcp
uv add "mcp[cli]" httpx
```

`mcp[cli]` 是 MCP 的 Python SDK，内置了 **FastMCP** 框架，用装饰器就能定义工具，非常简洁。`httpx` 是支持异步的 HTTP 客户端，用来请求 GitHub API。后面我们会用 `async def` 定义工具函数，在异步函数里不应使用 `requests`（它会阻塞事件循环），所以用 `httpx` 代替。

### 实现工具

创建 `server.py`：

```
import os
import httpx
from mcp.server.fastmcp import FastMCP

# 创建 MCP Server 实例
# name 会显示在客户端的工具列表里
# instructions 是 server 整体的使用说明（下面正文展开）
mcp = FastMCP(
    "github",
    instructions=(
        "提供 GitHub 仓库相关的查询能力，"
        "可以按关键词搜索仓库，也可以查询指定仓库的详细信息。"
        "用户问 GitHub 项目相关的事情时优先调用我，不需要去浏览器查询。"
    ),
)

# Token 从环境变量读取，不硬编码在代码里
GITHUB_TOKEN = os.environ.get("GITHUB_TOKEN", "")
HEADERS = {
    "Accept": "application/vnd.github+json",
    "User-Agent": "github-mcp-server",
}
if GITHUB_TOKEN:
    HEADERS["Authorization"] = f"Bearer {GITHUB_TOKEN}"

@mcp.tool()
async def search_repos(query: str, max_results: int = 5) -> str:
    """搜索 GitHub 仓库。

    Args:
        query: 搜索关键词，支持 GitHub 搜索语法
              （如 language:python stars:>100）
        max_results: 返回结果数量，默认 5
    """
    url = "https://api.github.com/search/repositories"
    params = {"q": query, "per_page": max_results, "sort": "stars"}

    async with httpx.AsyncClient() as client:
        response = await client.get(
            url, headers=HEADERS, params=params
        )
        # 如果请求失败（如 404、500），直接抛出异常
        response.raise_for_status()
        data = response.json()

    if not data["items"]:
        return "没有找到匹配的仓库。"

    results = []
    for repo in data["items"]:
        results.append(
            f"{repo['full_name']} (Star {repo['stargazers_count']})\n"
            f"  {repo['description'] or '无描述'}\n"
            f"  语言: {repo['language'] or '未知'}  "
            # GitHub 返回的时间格式如 "2024-01-15T08:30:00Z"，取前 10 位即日期
            f"最近更新: {repo['updated_at'][:10]}"
        )
    return "\n\n".join(results)

@mcp.tool()
async def get_repo_info(owner: str, repo: str) -> str:
    """获取指定 GitHub 仓库的详细信息。

    Args:
        owner: 仓库所有者（如 anthropics）
        repo: 仓库名称（如 claude-code）
    """
    url = f"https://api.github.com/repos/{owner}/{repo}"

    async with httpx.AsyncClient() as client:
        response = await client.get(url, headers=HEADERS)
        response.raise_for_status()
        data = response.json()

    license_name = "无"
    if data.get("license"):
        license_name = data["license"].get("name", "无")

    return (
        f"仓库: {data['full_name']}\n"
        f"描述: {data['description'] or '无描述'}\n"
        f"语言: {data['language'] or '未知'}\n"
        f"Star: {data['stargazers_count']}  "
        f"Fork: {data['forks_count']}\n"
        f"创建时间: {data['created_at'][:10]}\n"
        f"最近更新: {data['updated_at'][:10]}\n"
        f"默认分支: {data['default_branch']}\n"
        f"开源协议: {license_name}"
    )

if __name__ == "__main__":
    mcp.run(transport="stdio")
```

代码结构和前面写 Agent 工具很像，区别在定义方式上。[实现编程 Agent](https://labuladong.online/zh/ai-coding/basics/coding-agent/) 里我们用 JSON 描述工具的名称、参数和用途，这里用 `@mcp.tool()` 装饰器，FastMCP 会自动从函数的类型标注（如 `query: str` 表示参数类型是字符串，`-> str` 表示返回字符串）和 docstring 中提取这些信息，自动生成工具的参数描述，省了手写 JSON 的麻烦。

另外注意 `FastMCP("github", instructions=...)` 里的 `instructions` 参数。它和 `@mcp.tool()` 自动生成的「单个工具描述」不是一回事，两者粒度不同：

- `@mcp.tool()` 装饰器生成的是 **tool 粒度** 的描述，告诉模型「这个函数怎么调、参数啥意思」
- `instructions` 是 **server 粒度** 的描述，告诉调用方「整个 server 是干嘛的、什么时候该挑我而不是别的工具」

调用方拿到 `instructions` 后通常会把它注入到模型上下文里，让模型在「这么多 server 我该用谁」的时候有判断依据。所以即便你的 server 只有几个工具，也建议补上 `instructions`，写清楚「我擅长什么场景、什么场景下别用」，否则调用方就只能凭 server 名字瞎猜。

你可能注意到这里的函数用了 `async def` 而不是普通的 `def`，这是 Python 的异步写法。FastMCP 其实也支持普通的 `def`，但对于涉及网络请求的工具，建议用 `async def`，这样多个请求可以并发处理，不会互相阻塞。你只需要记住固定套路：函数用 `async def` 定义，调用网络请求前加 `await`，其他逻辑和普通函数没有区别。

注意 `GITHUB_TOKEN` 从环境变量读取，调用者完全不知道 Token 的存在，只能通过 `search_repos` 和 `get_repo_info` 这两个接口查数据。这就是 MCP 在安全性上的价值。

### 先测试一下

MCP SDK 自带了一个叫 **Inspector** 的测试工具，可以不接入任何 AI 客户端，单独验证你的 Server 是否正常：

```
# 设置 Token（可选，不设也能查公开仓库）
# Token 在 https://github.com/settings/tokens 页面生成
export GITHUB_TOKEN="ghp_xxxxxxxxxxxx"

# 启动 Inspector
uv run mcp dev server.py
```

这会打开一个网页界面，你可以在里面手动选择工具、填参数、点执行，看返回结果是否正确。确认没问题后，就可以接入 AI 客户端了。

## 两种传输方式：stdio 和 HTTP

工具写好了，怎么让 AI 客户端连上它？这涉及到**传输方式**的选择。

MCP 支持两种传输方式：**stdio** 和 **HTTP**。初次接触这两个概念可能会有点迷糊，但其实很好理解，我们一个一个来看。

### stdio：本地模式

stdio 就是标准输入输出（stdin/stdout），这是操作系统里进程间通信的最基本方式。

这种模式下，AI 客户端会**直接启动你的 Server 进程**，然后通过进程的标准输入输出来通信：客户端往 Server 的 stdin 写入请求（JSON 格式），从 Server 的 stdout 读取响应。

打个比方，stdio 就像对讲机：客户端启动 Server 进程就是「打开对讲机」，两边通过同一个通道一问一答，关掉进程就断了。

上面代码最后一行 `mcp.run(transport="stdio")` 用的就是这种模式。配置到 Claude Code 只需要告诉它怎么启动这个进程。

在你希望使用这个工具的项目根目录下创建 `.mcp.json` 文件（不是 MCP Server 的项目目录，而是你日常工作的项目目录），Claude Code 启动时会自动读取它来加载 MCP Server：

```
{
  "mcpServers": {
    "github": {
      "command": "uv",
      "args": [
        "--directory", "/你的路径/github-mcp",
        "run", "server.py"
      ],
      "env": {
        "GITHUB_TOKEN": "ghp_xxxxxxxxxxxx"
      }
    }
  }
}
```

注意这个文件里包含 Token，别提交到 Git 仓库，记得加到 `.gitignore` 里。

也可以用命令行一键添加，效果一样：

```
claude mcp add github -- uv --directory /你的路径/github-mcp run server.py
```

重启 Claude Code，它会自动启动你的 Server 进程，发现里面的两个工具。你对它说「帮我搜一下 star 最多的 Python web 框架」，它就会自动调用 `search_repos` 工具。

Codex 的接入几乎一样，只是配置写在 TOML 格式的 `~/.codex/config.toml`（参见 [安装使用 Codex](https://labuladong.online/zh/ai-coding/codex/install-and-use/)）。用 `codex mcp add github --env GITHUB_TOKEN=ghp_xxxxxxxxxxxx -- uv --directory /你的路径/github-mcp run server.py` 一键添加，它会写入一段和上面 JSON 等价的配置：

```
[mcp_servers.github]
command = "uv"
args = ["--directory", "/你的路径/github-mcp", "run", "server.py"]

[mcp_servers.github.env]
GITHUB_TOKEN = "ghp_xxxxxxxxxxxx"
```

字段和 Claude Code 的 `.mcp.json` 一一对应，只是 JSON 换成了 TOML。配好后在 Claude Code 或 Codex 里输入 `/mcp`，就能看到 `github` 这个 Server 和它提供的工具。

stdio 模式的特点是简单直接：Server 和 Client 在同一台机器上，不走网络，没有端口、没有 URL。客户端启动进程就连上了，关掉进程就断了，适合本地开发自用。

但它有一个限制：**只能本地用**。因为客户端必须能直接启动 Server 的进程，你没法把一个 stdio 模式的 Server 部署到远程服务器上给别人用。

### HTTP：远程模式

要让别人也能用你的工具，就需要 HTTP 模式。这就是我们熟悉的网络服务：Server 独立运行在某台机器上，Client 通过 URL 连接。

代码改动很小，只需要两处：在创建 `FastMCP` 时指定监听地址和端口，把 transport 换成 `streamable-http`（这是 MCP 协议规定的 HTTP 传输方式名称，支持流式推送）：

```
# 创建时指定 host 和 port
# 0.0.0.0 表示监听所有网络接口，这样其他机器才能访问
mcp = FastMCP("github", host="0.0.0.0", port=8000)

# ... 工具定义不变 ...

if __name__ == "__main__":
    mcp.run(transport="streamable-http")
```

启动 Server：

```
export GITHUB_TOKEN="ghp_xxxxxxxxxxxx"
uv run server.py
```

Server 启动后，FastMCP 默认把 MCP 端点挂载在 `/mcp` 路径下，完整地址是 `http://localhost:8000/mcp`。

如果你把它部署到云服务器上，假设地址是 `https://your-server.com`，团队成员在自己项目的 `.mcp.json` 里这样配就行了：

```
{
  "mcpServers": {
    "github": {
      "type": "http",
      "url": "https://your-server.com/mcp"
    }
  }
}
```

不需要安装任何依赖，不需要 Token，一个 URL 搞定。这就是开头说的场景：Token 留在你的服务器上，同事通过 MCP 协议查你的私有仓库数据。

Codex 同理，一行 `codex mcp add github --url https://your-server.com/mcp`，或直接在 `config.toml` 里写 `[mcp_servers.github]` 加一行 `url = "https://your-server.com/mcp"`。如果远程 Server 带了 Bearer Token 认证，再补 `--bearer-token-env-var` 指定读 token 的环境变量就行。

不过要注意，上面的例子是为了演示 HTTP 模式的用法，实际部署到公网时，**必须加上认证和访问控制**。MCP 规范定义了基于 OAuth 2.1 的可选授权机制，但大多数轻量级 MCP Server 不会自己实现完整的 OAuth 流程。如果你把一个没有认证的 MCP Server 直接暴露到公网，任何人都能调用你的工具、查你的私有数据。

常见的做法是在 Server 前面加一层反向代理（如 Nginx），配上 API Key 校验或 OAuth 认证。如果只是团队内部使用，限制只允许内网 IP 访问也是一种简单有效的方案。

### 怎么选

两种模式的区别用一句话概括：**stdio 是「启动进程」，HTTP 是「连接服务」**。

自己本地用、不需要远程访问，选 stdio，简单省事。需要给别人用、部署到服务器上，选 HTTP（记得加认证）。

实际开发中常见的做法是：先用 stdio 在本地开发调试，确认工具逻辑没问题后，改一行代码切到 HTTP 部署上线。

## 给 Agent 接上 MCP 工具

前面都是在 Claude Code 这样的现成客户端里使用 MCP。但如果你想在自己写的 Agent 里调用 MCP 工具呢？

MCP Python SDK 提供了 Client 模块，几行代码就能连上 Server 并调用工具。我们来把 [实现编程 Agent](https://labuladong.online/zh/ai-coding/basics/coding-agent/) 里的 Agent 改造一下，把本地工具换成 MCP 远程工具。

核心改动就两点：工具定义不再手写 JSON，而是从 MCP Server 动态获取；工具调用不再执行本地函数，而是通过 `session.call_tool()` 发给 MCP Server。

MCP Client 的连接代码涉及 Python 的异步语法（`async/await`），看着有点长，但其实是固定套路。我们先把连接逻辑封装成一个 `mcp_connect` 函数，这样主代码里只需要一行 `async with mcp_connect(...) as session` 就能拿到连接：

```
import os
import asyncio
import json
from contextlib import asynccontextmanager
from openai import OpenAI
from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

API_KEY = os.environ.get("API_KEY")
BASE_URL = os.environ.get("BASE_URL")
if not API_KEY or not BASE_URL:
    raise RuntimeError("请先设置环境变量 API_KEY 和 BASE_URL")

# 前面创建的 MCP Server 脚本的完整路径
MCP_SERVER = "/你的路径/github-mcp/server.py"

llm = OpenAI(api_key=API_KEY, base_url=BASE_URL)

@asynccontextmanager
async def mcp_connect(server_script):
    """连接本地 MCP Server 的固定写法，直接用就行"""
    server_dir, script = os.path.split(server_script)
    params = StdioServerParameters(
        command="uv", args=["--directory", server_dir, "run", script]
    )
    async with stdio_client(params) as (read, write):
        async with ClientSession(read, write) as session:
            await session.initialize()
            yield session

async def main():
    async with mcp_connect(MCP_SERVER) as session:
        # 从 MCP Server 动态获取工具列表
        # 转换成 OpenAI SDK 要求的格式
        mcp_tools = await session.list_tools()
        tools = []
        for tool in mcp_tools.tools:
            tools.append({
                "type": "function",
                "function": {
                    "name": tool.name,
                    "description": tool.description,
                    "parameters": tool.inputSchema,
                }
            })

        # 打印从 Server 获取到的工具信息
        print(f"已连接 MCP Server，发现 {len(tools)} 个工具：")
        for t in tools:
            print(f"  - {t['function']['name']}: {t['function']['description'].split(chr(10))[0]}")
        print()

        # Agent 循环（和前面的编程 Agent 结构一模一样）
        messages = [{"role": "system", "content": "你是一个 GitHub 助手。"}]
        print("输入问题开始对话，输入 q 退出\n")

        while True:
            user_input = input("你: ")
            if user_input.strip() == "q":
                break

            messages.append({"role": "user", "content": user_input})

            while True:
                response = llm.chat.completions.create(
                    model="deepseek-flash",
                    messages=messages,
                    tools=tools,
                    # 和编程 Agent 一样开启思考模式，决策每一步用哪个 MCP 工具
                    extra_body={"reasoning_effort": "high"}
                )
                msg = response.choices[0].message

                messages.append(msg)
                if msg.content:
                    print(f"AI: {msg.content}\n")

                # 模型不再请求工具，说明本轮任务结束，退出内层循环
                if not msg.tool_calls:
                    break

                for tool_call in msg.tool_calls:
                    args = json.loads(tool_call.function.arguments)
                    # 通过 MCP 协议调用远程工具
                    result = await session.call_tool(
                        tool_call.function.name, arguments=args
                    )
                    tool_result = result.content[0].text
                    print(f"  [MCP] {tool_call.function.name}({args})")
                    print(f"  [结果] {tool_result[:200]}")
                    messages.append({
                        "role": "tool",
                        "tool_call_id": tool_call.id,
                        "content": tool_result,
                    })

asyncio.run(main())
```

保存为 `agent_mcp.py`，设置好环境变量后运行：

```
export API_KEY="你的 API Key"
export BASE_URL="https://api.deepseek.com"
uv run python agent_mcp.py
```

输入「帮我搜一下 star 最多的 Python web 框架，然后看看排名第一的仓库详情」：

```
已连接 MCP Server，发现 2 个工具：
  - search_repos: 搜索 GitHub 仓库。
  - get_repo_info: 获取指定 GitHub 仓库的详细信息。

输入问题开始对话，输入 q 退出

你: 帮我搜一下 star 最多的 Python web 框架，然后看看排名第一的仓库详情

  [MCP] search_repos({'query': 'python web framework stars:>1000', 'max_results': 10})
  [结果] fastapi/fastapi (Star 96950)
  FastAPI framework, high performance, easy to learn, fast to code, ready for production
  语言: Python  最近更新: 2026-04-08

django/django (Star 87195)
  The Web framework for

  [MCP] get_repo_info({'owner': 'fastapi', 'repo': 'fastapi'})
  [结果] 仓库: fastapi/fastapi
描述: FastAPI framework, high performance, easy to learn, fast to code, ready for production
语言: Python
Star: 96950  Fork: 9029
创建时间: 2018-12-08
最近更新: 2026-04-08
默认分支: master
开源协议: M

AI: 排名第一的是 FastAPI（96950 star），创建于 2018 年，MIT 协议开源...
```

模型自己决定了两步操作：先搜索找到排名，再查排名第一的仓库详情。和 [实现编程 Agent](https://labuladong.online/zh/ai-coding/basics/coding-agent/) 里的修 bug 例子一样，Agent 循环的结构完全一样，外层 `while True` 等用户输入，内层 `while True` 让模型自主决定调什么工具。

变化只有两处。第一处，工具定义：之前是手写一大段 JSON，现在几行代码从 Server 动态拉取。第二处，工具调用：之前是 `func(**args)` 直接调本地函数，现在是 `session.call_tool(name, arguments=args)` 发给 MCP Server。

这就是 MCP 的全貌：Server 端用 `@mcp.tool()` 定义工具，Client 端用 `session.call_tool()` 调用工具，中间用标准协议通信。不管你的 Agent 是用 OpenAI SDK、Anthropic SDK 还是自己写的，接入 MCP 的方式都是一样的。

## 回顾

回头看，MCP 做的事情并不复杂：把工具从「写死在某个 Agent 的代码里」变成了「独立运行的标准化服务」。

[实现编程 Agent](https://labuladong.online/zh/ai-coding/basics/coding-agent/) 里我们用 JSON 描述工具、用 Python 函数实现逻辑，MCP 只是把这个过程标准化了：用 `@mcp.tool()` 装饰器代替手写 JSON，用 stdio 或 HTTP 代替进程内直接调用。工具还是那些工具，只是通信方式变了，可以独立部署、跨客户端复用。

如果你只是自己本地用几个简单工具，直接写脚本让 Claude Code 调用就行，别折腾 MCP。

后面还会介绍 [Claude Code 的 Skills 机制](https://labuladong.online/zh/ai-coding/claude-code/skills/)，它更适合本地场景：你可以把常用的脚本和工作流沉淀成 Skill，让 Agent 按需调用，不需要启动额外的 Server 进程。

MCP 的战场在「对外提供服务」：涉及 Token、API Key 这类敏感信息，需要多人共用、集中管控的场景，MCP 就是正确的选择。认证留在服务端，调用者通过标准协议使用工具，接触不到底层凭证。
