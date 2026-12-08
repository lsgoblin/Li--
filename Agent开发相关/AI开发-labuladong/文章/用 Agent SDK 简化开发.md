> 原文：[https://labuladong.online/zh/ai-coding/basics/agent-sdk/](https://labuladong.online/zh/ai-coding/basics/agent-sdk/)

# 用 Agent SDK 简化开发

在 [实现编程 Agent](https://labuladong.online/zh/ai-coding/basics/coding-agent/) 里我们用 80 行代码手写了一个编程 Agent。回顾一下，它的骨架就是一个双层 `while` 嵌套：

```
# 外层对话循环，每收到一条用户消息就交给内层处理
while True:
    user_input = input("你: ")
    messages.append({"role": "user", "content": user_input})

    # 内层 Agent 循环
    # 模型反复调用工具，直到它认为任务完成、不再请求工具调用
    while True:
        response = client.chat.completions.create(
            model="deepseek-flash", messages=messages, tools=tools, ...
        )
        assistant_message = response.choices[0].message
        messages.append(assistant_message)
        if assistant_message.content:
            print(f"AI: {assistant_message.content}")
        # 模型不再请求工具，说明本轮任务结束，退出内层循环
        if not assistant_message.tool_calls:
            break
        for tool_call in assistant_message.tool_calls:
            # 解析参数、调用对应工具函数、把调用结果塞回上下文
            ...
```

外层是普通的对话循环，每个聊天程序都长这样，因为要随时等待用户的输入。

真正的核心是**内层**那个 Agent 循环：调用大模型、检查有没有工具调用、执行工具、把结果塞回上下文，循环往复，直到模型给出最终回答。

Agent SDK 做的事情，其实就是把这个内层循环替你封装好。

我们手写的那个内层循环虽然能跑通，但相当简陋，很多边界情况根本没考虑。

比如模型第一次的回答不符合约束怎么办、怎么提示它重试、重试几次还不行该怎么收场？这些状况在我们的手写版都没处理。

而 Agent SDK 会提供一套现成的框架，简单几行配置就能实现一个比较可靠的 Agent 循环，具体怎么做我们后面慢慢讲。

目前主流的 Agent SDK 有这么几个：

- **Pydantic AI**：模型提供商无关，换一个字符串就能切换模型提供商，API 设计最简洁
- **OpenAI Agents SDK**：OpenAI 官方出品，特色是 Handoff 机制，支持多个 Agent 之间自动流转
- **LangGraph**：LangChain 生态的框架，用有向图定义执行流程，对复杂工作流的控制力最强
- **CrewAI**：角色扮演式的多 Agent 协作框架，给每个 Agent 设定角色和目标，像组建团队一样开发多 Agent 的协作场景

它们的上层设计各有侧重，但底层做的事情是一样的：替你跑那个内层的 Agent 循环，再把常见的使用场景封装好。

这篇文章先用 Pydantic AI 重写我们的编程 Agent，因为它是这几个里面最简洁的，很适合帮你理解 SDK 到底帮你做了什么。其余三个 SDK 的设计思路会在下一篇横向对比。

## 用 Pydantic AI 重写编程 Agent

先装依赖：

```
pip install pydantic-ai
```

我们还是用 DeepSeek 的模型，需要准备好你申请的 [API Key](https://labuladong.online/zh/ai-coding/basics/api-and-apikey/)，把下面的代码保存为 `agent.py`：

```
import os
import subprocess

from pydantic_ai import Agent
from pydantic_ai.models.openai import OpenAIChatModel
from pydantic_ai.providers.deepseek import DeepSeekProvider

# 从环境变量读取，避免把 API Key 硬编码到代码里
API_KEY = os.environ.get("API_KEY")
if not API_KEY:
    raise RuntimeError("请先设置环境变量 API_KEY")

# 显式构造 model + provider，后续想换其他模型
# 只需换模型名称和对应的 Provider 类即可
model = OpenAIChatModel(
    'deepseek-flash',
    provider=DeepSeekProvider(api_key=API_KEY),
)

agent = Agent(
    model,
    # instructions 就是手写版里的 System Prompt，SDK 自动放到上下文开头
    instructions="你是一个编程助手。你可以读写文件和执行命令来帮用户完成编程任务。\n"
                 "工作流程：先理解需求，写代码，然后运行验证。如果有错误就修复并重新运行，直到确认正确。",
)

# --- 工具定义 ---
@agent.tool_plain
def read_file(path: str) -> str:
    """读取指定文件的内容。

    Args:
        path: 文件路径
    """
    try:
        with open(path, "r", encoding="utf-8") as f:
            return f.read()
    except FileNotFoundError:
        return f"错误：文件 {path} 不存在"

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
    try:
        result = subprocess.run(
            command, shell=True, capture_output=True, text=True, errors="replace", timeout=10
        )
        output = result.stdout
        if result.returncode != 0:
            output += f"\n[错误] {result.stderr}"
        return output or "(无输出)"
    except subprocess.TimeoutExpired:
        return "[错误] 命令执行超时（10秒）"

# --- 启动 Agent ---
# message_history 跨轮次保留上下文，让 Agent 记得之前做过什么
history = []
print("编程 Agent 已启动，输入任务开始，输入 q 退出\n")

while True:
    user_input = input("你: ")
    if user_input.strip() == "q":
        break

    # run_sync 内部跑 Agent 循环：调模型、执行工具、把结果喂回上下文，直到模型给出最终回复
    result = agent.run_sync(user_input, message_history=history)
    # 把本轮新增的消息合并回历史，下一轮模型就能看到之前的所有操作
    history = result.all_messages()
    print(f"AI: {result.output}\n")
```

在终端里设好 API key 再运行脚本：

```
export API_KEY="你的 API Key"
python agent.py
```

整体结构和 [手写编程 Agent](https://labuladong.online/zh/ai-coding/basics/coding-agent/) 一致：外层 `while True` 接收用户输入，每收到一条消息就交给 SDK 跑一轮任务。

区别只在中间，**手写版那个内层 Agent 循环被一行代码 `agent.run_sync()` 替代了**。

`message_history` 这个参数是现有的上下文，SDK 会自动把 `user_input` 追加到上下文末尾，然后替我们调用模型，自动处理工具调用、结果解析、上下文更新等操作。当模型完成任务，SDK 会返回一个 `result` 对象，里面包含本轮的输出结果。

`result.all_messages()` 可以拿到本轮跑完后完整的上下文（包括 user、assistant、tool 消息），赋值回 `history`，以便用户的下一轮交互继续作为上下文传给模型。

上述流程等价于之前手写版里那个不断追加内容的 `messages` 列表，只是 SDK 包了一层，自动处理了所有细节。

跑一下，先让它写斐波那契，再追加一条要求改写：

```
编程 Agent 已启动，输入任务开始，输入 q 退出

你: 写一个 Python 程序 fib.py，接收命令行参数 n，输出第 n 个斐波那契数，然后测试 n=10 的结果是否正确
AI: 运行成功，输出 `55`，这正是第 10 个斐波那契数（F(0)=0, F(1)=1, ..., F(10)=55）。程序正确。

你: 给它加个参数校验，n 是负数时输出「不支持」
AI: 已加上校验。验证：n="-1" 输出「不支持」，n=10 仍输出 55，行为符合预期。
```

第二轮里模型直接知道「它」指的是 `fib.py` 文件，不需要重新说明，这就是 `message_history` 在起作用。

Pydantic AI 默认不打印中间的工具调用过程，想观察可以通过 `result.all_messages()` 拿到完整的消息历史，包括每次工具调用和返回值。

### 和手写版的对比

把这段代码和 [手写编程 Agent](https://labuladong.online/zh/ai-coding/basics/coding-agent/) 的 80 行版本放在一起看，工具函数的实现逻辑完全一样，变化的是框架层面的东西。

先说**工具定义**，手写版需要为每个工具写一大段 JSON Schema：

```
# 手写版：每个工具都要写这么一段
tools = [
    {
        "type": "function",
        "function": {
            "name": "read_file",
            "description": "读取指定文件的内容",
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {"type": "string", "description": "文件路径"}
                },
                "required": ["path"]
            }
        }
    },
    # write_file 和 run_command 还要再写两段类似的...
]
```

SDK 版本的代码底层也会生成这些 schema，但是不需要你来操心了。**`@agent.tool_plain` 装饰器会自动从函数的类型标注和 docstring 生成工具的 JSON Schema**。

具体来说，函数签名 `read_file(path: str) -> str` 告诉 SDK 参数名和类型，docstring 里的 `Args:` 部分提供参数和返回值的描述。

你只需要专注于实现函数逻辑，写好类型标注、docstring 即可。

再看 **Agent 循环部分**。手写版其实是两层 `while` 嵌套：外层接收用户输入，内层才是真正的 Agent 循环，每轮判断模型是否返回了工具调用、执行工具、把结果追加到上下文：

```
# 手写版：外层负责对话，内层负责 Agent 循环
while True:
    user_input = input("你: ")
    messages.append({"role": "user", "content": user_input})

    # 内层 Agent 循环：模型持续思考和行动，直到它决定停下来
    while True:
        response = client.chat.completions.create(
            model="deepseek-flash", messages=messages, tools=tools,
            extra_body={"reasoning_effort": "high"}
        )
        assistant_message = response.choices[0].message
        messages.append(assistant_message)
        if assistant_message.content:
            print(f"AI: {assistant_message.content}")
        if not assistant_message.tool_calls:
            break
        for tool_call in assistant_message.tool_calls:
            # 解析参数、执行工具、追加结果...
```

SDK 帮你封装的是**内层**那个 Agent 循环。

`agent.run_sync(user_input, message_history=history)` 这一行内部做的事和我们手写的内层 `while` 完全一样：调模型、检查工具调用、执行工具、把结果喂回上下文，循环往复，直到模型给出最终回答。

外层那个用户交互循环 SDK 不替你写，因为什么时候 prompt、输入怎么处理、要不要打印中间过程，都是产品层面的决策，SDK 不便替你定。它提供的衔接接口是 `message_history`：把上一轮跑出来的消息列表传进下一次调用，对话就自然延续下去了。

所以你看，SDK 并没有引入什么新概念，它做的事和我们手写的内层 Agent 循环一模一样，只是把重复的样板代码封装起来了，让你专注于工具的实现逻辑。

### 换模型有多简单

Pydantic AI 的一个优势是切换模型非常方便。前面我们显式构造了 `DeepSeekProvider`，换成别的模型只需要改 import 的 Provider 类和模型名：

```
# DeepSeek
from pydantic_ai.providers.deepseek import DeepSeekProvider
model = OpenAIChatModel('deepseek-flash',
                       provider=DeepSeekProvider(api_key=API_KEY))

# OpenAI
from pydantic_ai.providers.openai import OpenAIProvider
model = OpenAIChatModel('gpt-5.5',
                       provider=OpenAIProvider(api_key=API_KEY))

# Anthropic
from pydantic_ai.models.anthropic import AnthropicModel
from pydantic_ai.providers.anthropic import AnthropicProvider
model = AnthropicModel('claude-sonnet-4-6',
                      provider=AnthropicProvider(api_key=API_KEY))
```

工具定义和业务逻辑完全不用改，环境变量名也保持 `API_KEY` 不变。

回想一下手写版，切模型意味着改 `base_url`，改认证方式，可能还要调整请求格式。SDK 把这些差异全屏蔽了。

## SDK 还帮你做了什么

除了循环和模型抽象，实际开发中还有几件事手写都很烦，SDK 都封装好了：让模型按你定义的结构输出、把外部资源注入工具、工具出错时让模型自己换种姿势再调一次、在循环关键节点挂钩子做日志和监控。

下面一个个看。

### 结构化输出

手写版的 Agent 最终输出是一段自然语言。但实际项目里你经常希望模型最终给出**结构化的数据**，比如让它回答「2012 年夏季奥运会在哪里举办」时，直接拿到 `city` 和 `country` 两个字段。

用手写版做这件事很麻烦：要在 system prompt 里反复强调「请用 JSON 格式输出，字段是这些」，模型回复后你还要 `json.loads`，自己检查字段是不是齐全、类型对不对，错了还要让模型重来。

Pydantic AI 把这件事变成一行代码。定义一个 Pydantic 模型传给 `output_type`，SDK 就会自动把模型回答解析成这个类型的对象：

```
from pydantic import BaseModel
from pydantic_ai import Agent

class CityLocation(BaseModel):
    city: str
    country: str

agent = Agent('deepseek:deepseek-flash', output_type=CityLocation)
result = agent.run_sync('2012 年夏季奥运会在哪个城市举办？')

# result.output 直接就是 CityLocation 实例，IDE 有字段补全
print(result.output)        # city='伦敦' country='英国'
print(result.output.city)   # 伦敦
```

模型如果输出的字段对不上 schema，SDK 会自动让模型重试，直到 Pydantic 校验通过为止。这一层校验、解析、重试的逻辑，手写版你得自己实现一整套。

**底层原理**：SDK 内部把 `CityLocation` 转成 JSON Schema，作为一个名叫 `final_answer` 的特殊「输出工具」注册到 `tools` 列表里，并在 while 循环里多加一个退出条件：

```
# 1. SDK 帮你额外注册一个特殊工具
tools.append({
    "type": "function",
    "function": {
        "name": "final_answer",
        # Pydantic 自动生成
        "parameters": CityLocation.model_json_schema(),
    }
})

# 2. while 循环里多一个退出条件
for tool_call in assistant_message.tool_calls:
    if tool_call.function.name == "final_answer":
        # 模型选择了输出工具，参数就是结构化结果
        return CityLocation(**json.loads(tool_call.function.arguments))
    # 否则按普通工具照常执行
```

它只是借用了模型本来就有的「工具调用」能力来强制约束输出格式，进一步方便你进行开发，并没有发明什么新机制。

### 工具拿到运行时上下文

前文编程 Agent 的工具直接读写本地文件就行，不需要外部上下文。但放到真实业务里就不一样了。

想象你做一个笔记助手 Agent，部署成服务给很多用户用，工具要从数据库里查「当前请求的这个用户」的笔记，至少要拿到两样东西：

- `user_id`：当前是谁，用来做权限隔离，alice 不能看到 bob 的笔记
- 一个数据库连接对象：多个用户复用连接池，而不是每个用户都单独连接数据库

这两样东西每个请求都不一样，用全局变量做不到。

Pydantic AI 通过 `deps` 做依赖注入：把这些资源打包成一个对象传给 `run_sync`，工具函数声明 `RunContext` 参数就能拿到。

```
# 伪码示例
from dataclasses import dataclass
from pydantic_ai import Agent, RunContext

# 用简单的内存字典模拟一个笔记数据库，实际项目里换成真实的 DB 连接
class NotesDB:
    _store = {
        "alice": [{"title": "Redis 入门笔记"}],
        "bob":   [{"title": "MySQL 索引原理"}],
    }
    def search(self, user_id: str, keyword: str) -> list[dict]:
        return [n for n in self._store.get(user_id, []) if keyword in n["title"]]

@dataclass
class AppContext:
    user_id: str      # 当前请求的用户
    db: NotesDB       # 复用的 DB 连接池

agent = Agent(
    'deepseek:deepseek-flash',
    deps_type=AppContext,
    instructions='你是用户的私人笔记助手，回答前用 search_notes 在他的笔记里搜一下。',
)

# 装饰器从 @agent.tool_plain 换成 @agent.tool，第一个参数声明 RunContext
@agent.tool
def search_notes(ctx: RunContext[AppContext], keyword: str) -> list[dict]:
    """在当前用户自己的笔记里搜索关键词。"""
    # 工具自动拿到 user_id 做权限隔离，等价于 SQL 里的 WHERE user_id=?
    return ctx.deps.db.search(ctx.deps.user_id, keyword)

# 同一个 Agent 实例，服务两个不同的用户，deps 决定能看到谁的数据
db = NotesDB()
agent.run_sync('我之前记过 Redis 的笔记吗？', deps=AppContext(user_id="alice", db=db))
agent.run_sync('我之前记过 Redis 的笔记吗？', deps=AppContext(user_id="bob", db=db))
```

跑出来 alice 能搜到自己的 Redis 笔记，bob 搜不到，互不串台。

需要 `deps` 的工具用 `@agent.tool` 装饰器即可，其余写法不变。

**底层原理**：SDK 内部维护一个 `RunContext` 对象，里面挂着 `deps` 和当前调用相关的元信息（模型、消息历史、重试次数等）。

SDK 检测到工具签名第一个参数是 `RunContext` 类型时，自动改成：

```
# 执行工具时多塞一个 run_context 参数
result = func(run_context, **args)
```

`run_context` 在每次 `run_sync` 调用时根据传入的 `deps` 重新构造。这样一来同一个 Agent 实例服务多个并发请求时，每个请求都拿到自己专属的 `deps`，不会互相影响。

### 工具失败时让模型自己换招

举个真实场景：你做一个**日程助手**，工具 `schedule_reminder(content, when)` 把提醒写入日程表，`when` 要求是 `YYYY-MM-DD HH:MM` 格式的绝对时间。

但问题来了：用户大概率不会按格式说话。

他们会说「明天下午三点」「周末早上」「今晚」。模型从对话里拿到这些表达，第一反应往往是原样塞进 `when` 参数，于是工具拿到一个解析不了的字符串。

手写版的处理方式一般是 return 一个错误字符串：

```
return f"错误：{when} 不是 YYYY-MM-DD HH:MM 格式"
```

模型看到错误确实知道格式不对，**但它不知道当前是哪一天，无法理解类似「明天下午三点」到底如何转化为 YYYY-MM-DD HH:MM 格式**，于是可能继续乱猜日期，或者反过来问用户「请告诉我现在是几月几号」，用户体验比较差。

Pydantic AI 的 `ModelRetry` 异常专门解决这种事：抛出 `ModelRetry("具体怎么改")`，SDK 把提示语作为重试消息喂回模型，并自动限制重试次数：

```
from datetime import datetime
from pydantic_ai import Agent, ModelRetry

agent = Agent(
    'deepseek:deepseek-flash',
    instructions='你是日程助手，把用户给的时间转成绝对时间后调用 schedule_reminder。',
)

@agent.tool_plain(retries=2)  # 调用失败时最多再重试 2 次（加上首次最多 3 次）
def schedule_reminder(content: str, when: str) -> str:
    """添加一条定时提醒。"""
    print(f"[tool] called with when={when!r}")
    try:
        datetime.strptime(when, "%Y-%m-%d %H:%M")
    except ValueError:
        now = datetime.now().strftime('%Y-%m-%d %H:%M')
        # 关键：retry 提示里同时给「格式要求」和「当前时间」
        # 方便模型理解并给出正确的日期格式
        raise ModelRetry(
            f"when={when!r} 格式不对，必须是 'YYYY-MM-DD HH:MM'。"
            f"当前时间是 {now}，请基于它把用户给的相对时间换算成绝对时间后重试。"
        )
    return f"已设置提醒：{when} {content}"
```

跑一下，用户用相对时间表达：

```
result = agent.run_sync('帮我设个提醒：明天晚上 8 点出门跑步')
```

终端输出（具体日期取决于你跑代码时的当天）：

```
[tool] called with when='明天晚上 8 点'           # 第一次原样传过来，触发 retry
[tool] called with when='2026-05-12 20:00'      # 收到提示后基于当前时间换算重试
```

如果连续 2 次都失败，SDK 会抛出 `UnexpectedModelBehavior` 异常，避免无限循环烧 token。

这一套「重试上限 + 提示喂回模型」的逻辑，手写版你得自己写状态机管理重试计数、构造 retry 消息、判断什么时候放弃。

**底层原理**：SDK 在执行工具时套了一层 try/except。捕获 `ModelRetry` 后，把异常消息当作工具的返回值追加到 `messages`，回到 while 循环让模型再生成一次工具调用。本质上就是给手写版的工具执行加几行：

```
# 手写版的工具执行处，原本只是把 result 塞回 messages：
try:
    result = func(**args)
    messages.append({"role": "tool", "content": result})
except ModelRetry as e:
    retry_count[name] += 1
    if retry_count[name] > max_retries:
        raise UnexpectedModelBehavior(...)   # 重试上限
    messages.append({"role": "tool", "content": f"[retry] {e}"})
    # 循环回去模型会看到这条消息，重新生成工具调用
```

模型看到的 retry 消息和普通 tool 消息一样，只是内容是你写的提示语。模型在下一轮自动按提示调整参数再调一次工具，不需要任何额外的 prompt 工程。

### 给 Agent 装钩子

前面三个能力都是「SDK 帮你做事」。反过来你也常想在 SDK 跑循环时插自己的逻辑，比如调模型前打日志、调完统计 token、出错告警一下。

手写版的 while 循环里你想加什么直接插一行就行。但用了 SDK 之后循环被 `run_sync` 封装了，怎么插手？

答案是 Hooks，和前文 [Claude Code 的 hooks](https://labuladong.online/zh/ai-coding/claude-code/hooks/) 思路一样，只是这次是装在你自己写的 Agent 上。

```
from pydantic_ai import Agent
from pydantic_ai.capabilities import Hooks

hooks = Hooks()

@hooks.on.before_model_request
async def log_before(ctx, request_context):
    print(f"[before] 即将调用模型，上下文消息数 {len(request_context.messages)}")
    # 如果需要修改上下文内容，也可以直接修改 messages 数组再返回
    return request_context

@hooks.on.after_model_request
async def log_after(ctx, request_context, response):
    usage = response.usage
    print(f"[after] input_tokens={usage.input_tokens} "
          f"output_tokens={usage.output_tokens}")
    return response

agent = Agent('deepseek:deepseek-flash', capabilities=[hooks])
result = agent.run_sync('用一句话介绍长城。')
# [before] 即将调用模型，上下文消息数 1
# [after] input_tokens=9 output_tokens=28
```

`before_model_request` 在每次调模型前触发，可以拿到完整的 `messages` 列表，甚至能改写后再返回；`after_model_request` 在模型返回后触发，能拿到 token 用量。

除此之外还有 `model_request_error`、工具调用相关的钩子等，常用来做日志、限流、计费、监控等逻辑，非常方便，代码也比较优雅。

**底层原理**：SDK 的 while 循环在「调模型」这一步前后预留了几个挂载点，我们手写版调模型只有一行：

```
response = client.chat.completions.create(model=..., messages=messages, ...)
```

SDK 把它包成这样：

```
# 调模型之前，遍历所有注册的 before_model_request 钩子依次调用
# 并传入完整上下文
for hook in before_model_request_hooks:
    request_context = await hook(run_context, request_context)
# 调模型
response = await model.request(request_context)
# 调模型之后，遍历 after_model_request 钩子
# 并传入完整上下文和此次模型的 response
for hook in after_model_request_hooks:
    response = await hook(run_context, request_context, response)
```

每个钩子拿到的 `request_context` 是真实即将发出去的请求对象（包含 messages、model_settings 等），所以你能在 `before_model_request` 里修改 messages，比如截断历史只保留最近 10 条，或者塞一段系统提示。

回头看，Pydantic AI 没有引入什么新东西，全是手写版内层 Agent 循环的工程封装：复用工具调用机制做结构化输出、给工具调用多传一个上下文参数、用 try/except 把异常转成 retry 消息、在循环关键节点埋回调点。

其他主流 SDK 在这些点上设计大同小异，只是 API 名字不同。

## 最后总结

这一篇我们用 Pydantic AI 把编程 Agent 重写了一遍，看了切换模型、结构化输出、依赖注入、工具重试和 hooks 这几个常用功能。

这些能力按需选用：本地写个小脚本基本只要工具装饰器和 `run_sync` 就够，做成线上服务才会用到 deps 隔离用户、hooks 接监控。

剩下的 OpenAI Agents SDK、LangGraph、CrewAI 三个 SDK 在设计理念上各有侧重，下一篇会横向对比它们的设计思路和适用场景。
