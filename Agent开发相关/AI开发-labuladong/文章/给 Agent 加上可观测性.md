> 原文：[https://labuladong.online/zh/ai-coding/basics/agent-observability/](https://labuladong.online/zh/ai-coding/basics/agent-observability/)

# 给 Agent 加上可观测性

在 [用 Agent SDK 简化开发](https://labuladong.online/zh/ai-coding/basics/agent-sdk/) 里，那个内层的 Agent 循环被一行 `agent.run_sync()` 接管了，方便是方便，但也带来一个新问题：

Agent 循环的细节被 SDK 隐藏了，Agent 执行过程中调了哪些工具、传了什么参数、消耗了多少 token，全都看不见。

那篇结尾我们用 hooks 在调用前后打了几行日志，已经能看到一点中间过程。这篇就顺着往下走，先把「Agent 到底做了什么」这件事彻底看清楚，再讲生产环境里大家是怎么对 Agent 做监测的。

知道程序内部正在发生什么、每一步花了多长时间，这个能力在工程上叫**可观测性**（observability）。良好的可观测性方便我们排查程序的问题，否则程序就是个黑盒，出了问题完全无从下手。

## 观测 Agent 的工具调用

最直接的需求是：每次 Agent 调用工具时，我想知道它调了哪个工具、传了什么参数，这样方便调试问题。

这正是 hooks 的用武之地。Pydantic AI 提供一个 `before_tool_execute` Hook，在每个工具真正执行之前触发，能拿到工具名和模型决定的调用参数，甚至可以修改工具的参数。

我们继续用 [用 Agent SDK 简化开发](https://labuladong.online/zh/ai-coding/basics/agent-sdk/) 里实现的编程 Agent，只在它身上加一个 `before_tool_execute` Hook：

```
import os
import subprocess

from pydantic_ai import Agent
from pydantic_ai.models.openai import OpenAIChatModel
from pydantic_ai.providers.deepseek import DeepSeekProvider
from pydantic_ai.capabilities import Hooks

# 从环境变量读取 API Key，使用 DeepSeek 模型
model = OpenAIChatModel(
    "deepseek-flash",
    provider=DeepSeekProvider(api_key=os.environ["API_KEY"]),
)

hooks = Hooks()

# 工具执行前触发：tool_def.name 是工具名，args 是模型决定的参数
@hooks.on.before_tool_execute
async def log_tool_call(ctx, *, call, tool_def, args):
    print(f"[tool] 调用 {tool_def.name}，参数 {args}")
    # 如有需要，也可以在这里修改 args
    # 返回的值会作为函数调用的参数，我们这里原样返回
    return args

agent = Agent(
    model,
    instructions="你是一个编程助手，可以读写文件和执行命令完成编程任务。",
    capabilities=[hooks],
)

@agent.tool_plain
def write_file(path: str, content: str) -> str:
    """将内容写入指定文件。

    Args:
        path: 文件路径
        content: 要写入的内容
    """
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)
    return f"已写入 {path}"

@agent.tool_plain
def run_command(command: str) -> str:
    """执行一条 shell 命令并返回输出。

    Args:
        command: 要执行的命令
    """
    result = subprocess.run(
        command, shell=True, capture_output=True, text=True, errors="replace", timeout=10
    )
    return result.stdout or "(无输出)"

result = agent.run_sync("写一个 hello.py，打印 Hello, World!，然后运行它")
print(f"\nAI: {result.output}")
```

设置好 [API Key](https://labuladong.online/zh/ai-coding/basics/api-and-apikey/) 后跑一下，终端里多出两行带 `[tool]` 前缀的日志：

```
[tool] 调用 write_file，参数 {'path': 'hello.py', 'content': 'print("Hello, World!")\n'}
[tool] 调用 run_command，参数 {'command': 'python hello.py'}

AI: ✅ 成功！hello.py 已创建并运行，输出结果为 Hello, World!
```

原本 `run_sync` 是个黑盒，现在它内部的行为被打印出来了：模型先调 `write_file` 把代码写进文件，再调 `run_command` 运行验证，每一步的参数都看得清清楚楚。

`before_tool_execute` 的几个参数里，`tool_def.name` 是工具名，`args` 是模型这次决定传的参数字典。钩子函数最后要把 `args` 原样返回，因为这个返回值会作为真正传给工具的参数。

## 记录 token 花销

光知道调了什么工具还不够，实际项目里你还很关心一件事：这次调用花了多少钱。

[上下文和 token 到底是什么](https://labuladong.online/zh/ai-coding/basics/messages-and-tokens/) 里讲过，大模型是按 token 计费的，所以盯住 token 用量等于盯住成本。

token 用量在每次 LLM 调用后才有。Pydantic AI 提供一个 `after_model_request` 钩子，在每次完成 LLM 接口调用后执行，可以从 `response.usage` 里获取 token 消耗详情。

在上面的代码里再加一个钩子函数：

```
# 每次模型请求返回后触发
@hooks.on.after_model_request
async def log_usage(ctx, *, request_context, response):
    # 从 response.usage 取本次的 token 用量
    usage = response.usage
    print(f"[usage] 输入 {usage.input_tokens} tokens，输出 {usage.output_tokens} tokens")
    return response
```

再跑一遍 Agent 脚本，`[usage]` 和 `[tool]` 交替出现：

```
[usage] 输入 397 tokens，输出 104 tokens
[tool] 调用 write_file，参数 {'path': 'hello.py', 'content': 'print("Hello, World!")\n'}
[usage] 输入 517 tokens，输出 61 tokens
[tool] 调用 run_command，参数 {'command': 'python hello.py'}
[usage] 输入 594 tokens，输出 37 tokens
```

来仔细理解一下这段日志输出。

`[usage]` 出现了 3 次，说明触发了 3 次模型 API 调用，Agent 循环在正常工作。

注意输入 token 在往上涨，397 -> 517 -> 594。我们在 [上下文和 token 到底是什么](https://labuladong.online/zh/ai-coding/basics/messages-and-tokens/) 里介绍过，messages 数组（上下文）会不断累加，每次调用 LLM API 接口的内容越来越长，所以 token 用量会越来越多。

我们这里打印的 token 数是**每次**调用模型的 token 消耗，总的 token 消耗还要再求和。比如这三次 LLM 调用，输入 token 的总和是 397 + 517 + 594 = 1508，对于比较长的 Agent 任务，是非常消耗 token 的。

还有 `[usage]` 总是打在对应 `[tool]` 前面，因为 Agent SDK 是先调用 LLM（触发 `after_model_request`），然后才根据模型的返回结果去执行工具（触发 `before_tool_execute`）。

到这里，`run_sync` 这个函数内部的关键动作就通过日志的方式显示出来了。不过这种手动打日志的方式有两个问题：

一是麻烦，想看工具调用就得添加 `before_tool_execute`，想看 token 就得添加 `after_model_request`，以后每多关心一项，比如每一步的延迟、出错的堆栈、是哪个用户触发的，都得自己再写一个 hook 并打印日志。

二是不规范：打出来的是平铺的纯文本，本地一次跑一个任务还看得过来，可一旦上线供用户使用，每天成千上万次任务的日志混在一起，这些散落的文本根本没法做统一的查询和分析。

这其实不是 AI 应用独有的问题，普通的后端服务早就遇到过，也早就有了一套通用的解决方案，叫 OpenTelemetry。

## OpenTelemetry 简介

[OpenTelemetry](https://opentelemetry.io/)（简称 OTel）是目前可观测性领域的事实标准，属于 CNCF（云原生计算基金会）的项目。

想把执行过程记成结构化数据，得先有个数据模型。OpenTelemetry 用的是一套叫 **trace 和 span** 的模型：

- 一次完整的操作是一个 **trace**，比如我们可以把用户和 Agent 的一次对话作为一个 trace
- 操作内部的每一个步骤（每次模型调用、每次工具调用）是一个 **span**
- span 之间有父子嵌套关系，靠一个共同的 trace_id 串成一棵树

这套模型不是为 AI 发明的，它来自传统后端的**分布式链路追踪**，本来是用来追踪一个请求在多个微服务之间怎么流转的。

比如在复杂的业务系统中，一个用户请求可能要经过风控系统、订单系统、物流系统等多个内部微服务，我们就希望这个请求在多个系统中有一个全局唯一的 ID，方便观测它经过的路径，以及每个环节的耗时等详细信息。

那么我们的 Agent 服务也可以理解为一个普通的后端服务，当然也可以接入 OTel。

Pydantic AI SDK 内置了对 OTel 的支持，配合 [Logfire](https://pydantic.dev/logfire) 这个包，几行代码就能让 agent run 产出 span。

Logfire 是 Pydantic 官方出的一个 Python 包，能按 OTel 标准自动把 Agent 每一步的数据收集起来。收集到的数据既能直接打到本地终端，也能上传到远端平台。

给之前实现的 Agent 代码加几行 logfire 的调用：

```
import logfire
from pydantic_ai import Agent

# send_to_logfire=False：只在本地输出，不上传到云平台
logfire.configure(send_to_logfire=False)
# 给所有 Agent 自动埋点，每次 run 都会产出 span
logfire.instrument_pydantic_ai()

# 下面的 model、Agent 定义和工具都和前面一样，不用再挂 hooks
agent = Agent(model, instructions="...")
# ... write_file、run_command 工具定义照旧 ...

result = agent.run_sync("写一个 hello.py，打印 Hello, World!，然后运行它")
```

前面那些 hook 函数一个都不用写，只需加上几行 logfire 相关的代码，工具调用就自动打印出来了。而且不再是平铺的几行，是一棵带缩进的树：

```
21:45:28.180 agent run
21:45:28.184   chat deepseek-flash
21:45:32.458   running tool: write_file
21:45:32.461   chat deepseek-flash
21:45:34.266   running tool: run_command
21:45:34.306   chat deepseek-flash
```

这棵树在本地调试时已经够用，但它只是把 span 打到终端看看，真正到了生产环境，你关心的问题会更多：

这周平均每次任务花多少钱？哪个工具最慢？哪些任务卡在了死循环里？这些都得把大量数据积累起来做聚合统计，本地终端这种一次性输出根本办不到。

OTel 真正的价值是把这些 span 上报到一个专门的平台，在那里集中查询、聚合、画图、告警。

## 接入云平台

前面用 Logfire 这个包只是把数据收集出来打到本地终端。其实 Pydantic 官方还维护了一个同名的云平台（也叫 Logfire），你只要改一点配置，就能用这个包把收集到的 tracing 数据上传上去。

流程不复杂：去 [logfire.pydantic.dev](https://pydantic.dev/logfire) 注册个账号，创建一个项目，在项目设置里生成一个 API key，授予 `project:write_otlp` scope 的权限即可。

然后，代码修改一下 logfire 相关的调用：

```
import logfire
from pydantic_ai import Agent

# 去掉 send_to_logfire=False，SDK 会自动读取 LOGFIRE_TOKEN 环境变量，把数据上报到云端
logfire.configure(service_name="coding-agent")
logfire.instrument_pydantic_ai()

# 下面 model、Agent 定义和工具都和前面一样
agent = Agent(model, instructions="...")
result = agent.run_sync("写一个 hello.py，打印 Hello, World!，然后运行它")
```

`service_name` 设置为这个 Agent 的名字即可，后台用它把不同 Agent 服务的数据分开。运行前把刚才申请的 apikey 配到环境变量里：

```
export LOGFIRE_TOKEN="你的 apikey"
python agent.py
```

跑完打开网页后台，刚才那几次 run 就都在了。点开其中一次能看到一棵可点击的 trace 树，和前面终端里那棵是一回事，只不过这里能展开每个 span 看完整的入参出参、调用耗时，也能按 trace_id 搜某一次具体的 run：

切到 Agents 统计视图，则是把一段时间内的数据聚合起来看，比如这个 agent 跑了几次、平均耗时多久、总共花了多少钱。这些都是平台按 OTel 标准字段自动算出来的，不用自己写聚合逻辑：

个人用有免费额度，平时学习和小项目完全够。

因为底层是 OTel 这套通用标准，所以各大云厂商的可观测服务都能接，换平台时业务代码基本不用动，改的只是上报配置。

如果换成别的 OTel 平台，就改用 OTel 规定的两个标准环境变量：`OTEL_EXPORTER_OTLP_ENDPOINT` 填平台的数据接收地址，`OTEL_EXPORTER_OTLP_HEADERS` 填鉴权信息即可：

```
# 设置数据接收地址
export OTEL_EXPORTER_OTLP_ENDPOINT="https://xxx/api/public/otel"
# 设置鉴权头
export OTEL_EXPORTER_OTLP_HEADERS="Authorization=Basic your-token"
```

具体的 Endpoint 和鉴权信息，可以根据你是用的云平台的文档具体配置。

设置好环境变量后，代码会自动读取并把数据上报，你的代码不需要做任何改动。

## OpenTelemetry 的优势

你可能会问：为什么不自己 `print` 一套日志上报，非得用 OTel 这套标准？

**一是结构化和自动串联**。每个 span 自带 ID、父子关系和时间戳，同一次 run 的所有 span 被一个 trace_id 自动串成一棵树。你想复盘「某用户那次报错的请求到底经历了什么」，按 trace_id 一查，整棵调用树连同每步的入参、出参、耗时全都在。

**二是厂商中立，这是最关键的一点**。因为 OTel 只规定数据格式和传输协议，不绑定具体平台，你的代码按这套标准埋点，数据发到哪里都行。今天用 Logfire，明天可以换成阿里云、AWS、GCP 自带的可观测平台，业务代码一行不改，只需改两个环境变量，就可以上传并分析数据。

**三是一次埋点，多处可用**。同一份 span 数据可以同时发往多个地方，本地开发时打到终端调试，线上同时发到云端平台分析，代码埋点只需要做一次。

**四是 AI 和传统后端能统一进同一条 trace**。你的 Agent 服务通常不只有 LLM 调用，还有 HTTP 接口、数据库查询这些传统组件。OTel 本来就是给传统后端做追踪的成熟标准，现在补上了 AI 这块，于是「请求进来 -> 查数据库 -> 调 LLM -> 调工具 -> 返回」整条链路能放进同一个 trace 端到端地看，而不是 LLM 一套工具、后端一套工具，那样开发体验比较割裂。

**五是标准化协议，平台拿到就能直接用**。OTel 有一套专门针对 AI 的 [GenAI 语义约定](https://opentelemetry.io/docs/specs/semconv/gen-ai/)，把模型名、token 数、延迟、成本这些字段的命名统一了。

任何一个支持 OTel 的平台拿到数据就能自动帮你算总成本、请求延迟、工具成功率等指标，不用你自己写分析逻辑。虽然这套约定本身还在持续演进，但目前已经被 Google Cloud、AWS 等一大批平台陆续采纳。

## 最后总结

这篇我们给 Agent 加上了可观测性，最开始用 hooks 手动打日志，`before_tool_execute` 看工具调用，`after_model_request` 看 token，能把 `run_sync` 黑盒里的动作翻出来，但每多看一项就得多写一个 hook，打出来还是平铺的纯文本。

更通用的做法是接入 OpenTelemetry：本地开发时两行配置就能把每一步打印成带缩进的 trace，连 hooks 都省了。做成正经服务上线，再把这些 trace 和 span 上报到云平台，按请求回放、聚合分析、告警，而且厂商中立不被锁定。

可观测性是 Agent 从「能跑」到「能上线」绕不过的一环。本地随手调试 hooks 就够用，但正经上线，OTel 才是更专业的选择。
