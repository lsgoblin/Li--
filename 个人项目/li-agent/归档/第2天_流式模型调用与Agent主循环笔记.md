---
维护日期: 2026-12-09
---

# 第 2 天：流式模型调用与 Agent 主循环笔记

整理日期：2026-10-30  
项目：`D:\test\coding-agent`  
范围：本轮学习中关于安全规则、模型流、事件结构、函数传参、Agent 主循环和项目分层的实际疑问；其中部分问题发生在前一天晚间。  
依据：对话中的问题，以及整理时重新读取的 `app.py`、`deepseek.py`、`types.py`、`loop.py`、`tools.py`、`safety.py` 和相关测试。  
前一天笔记：[第1天_Python语法与工具执行笔记.md](D:/大三上/coding-agent/第1天_Python语法与工具执行笔记.md)

阅读方式：先看第 1、2 节建立整体链路，再重点复习第 3 节的函数传递。后面的代码片段有些是教学展开，用于理解，不是要求替换项目源码。标有省略号或占位名称的片段不能直接当作完整程序运行。

## 1. 这次最重要的三条链路

### 1.1 模型流函数是怎样从 app.py 传到 loop.py 的

```text
deepseek.py 定义 stream_chat
    ↓ app.py 导入这个函数
partial(stream_chat, ...) 预填密钥、地址、模型名
    ↓ 得到一个可调用对象，保存到 app.py 的 stream
run(..., stream=stream)
    ↓ 通过函数参数传递对象
loop.py 的形参 stream 接收到这个对象
    ↓ 调用 stream(state.messages, schemas)
partial 合并参数，调用 stream_chat
    ↓ 得到异步生成器对象
async for 开始读取，驱动 stream_chat 函数体执行
    ↓ stream_chat 发请求、读取数据、yield 事件
loop.py 中的 event 接收每条事件
```

关键：对象能跨文件使用，是因为调用函数时传了参数；`StreamFn` 只描述类型，不负责传递对象。

### 1.2 模型数据怎样变成正文

```text
DeepSeek 的流式响应
    ↓ SDK 提供响应流 response
async for chunk in response
    ↓ 从一包数据中取正文 delta.content
StreamEvent(kind="text_delta", text=delta.content)
    ↓ yield
loop.py 的 event
    ↓ text.append(event.text)
"".join(text)
    ↓ 保存为这一轮 assistant 消息的 content
```

这里有三个不同层次：`chunk` 是 SDK 的响应数据包；`StreamEvent` 是项目自己的事件结构；完整正文是多条正文事件的文本拼接结果。

### 1.3 Agent 为什么可以连续做事

```text
用户任务进入 messages
    ↓
调用模型，完整接收一轮响应
    ↓
如果模型完成回答：结束任务
如果模型请求工具：执行工具
    ↓
把工具结果追加到 messages
    ↓
下一轮调用模型，模型能够看到工具结果
```

模型并不直接执行本地 Python 工具。模型提供调用请求，`loop.py` 根据请求执行已注册的工具。

## 2. coding_agent、agent_core、agent_ai 是什么

这三个目录是同一个 Python 项目中的三个包，按职责拆分，不是三个分别运行的程序。

| 包 | 主要职责 | 本轮读过的文件 |
|---|---|---|
| `agent_ai` | 与模型通信，把响应整理为事件 | `deepseek.py`、`types.py` |
| `agent_core` | 运行循环、保存状态、调度通用工具 | `loop.py`、`state.py`、`tools.py` |
| `coding_agent` | 组装具体编程助手，提供配置、CLI 和编程工具 | `app.py`、`config.py`、`core/tools/`、`core/safety.py` |

依赖关系：

```text
coding_agent → agent_core → agent_ai
      └──────────────────→ agent_ai
```

箭头表示“使用对方提供的代码”，不是程序逐个目录执行的顺序。例如：

```python
# coding_agent/app.py 使用运行层和模型层
from agent_core.loop import run
from agent_ai.deepseek import stream_chat

# agent_core/loop.py 使用模型层的数据结构
from agent_ai.types import StreamEvent
```

`coding_agent/core` 与 `agent_core` 也不是同一个东西：前者是这个编程应用的具体能力，后者是通用 Agent 运行逻辑。

## 3. 反复追问的重点：stream 到底怎样调用 stream_chat

### 3.1 先区分三个概念

```python
StreamFn = Callable[
    [list[dict[str, Any]], list[dict[str, Any]]],
    AsyncIterator[StreamEvent],
]
```

这是给一种可调用对象的类型起名。它描述：

```text
接收两个参数：
    第一个是消息列表
    第二个是工具说明列表
返回：能够异步逐条读取 StreamEvent 的对象
```

接下来：

```python
async def run(task, *, stream: StreamFn, ...):
    ...
```

这里 `stream` 才是参数名，`StreamFn` 是它的类型提示。

再接下来：

```python
await run(task, stream=model_stream, ...)
```

这里右侧的 `model_stream` 才是实际传入的值。它可以是符合要求的函数或其他可调用对象。

| 项目代码 | 基础类比 | 身份 |
|---|---|---|
| `stream` | `name` | 参数名称 |
| `StreamFn` | `str` | 类型提示 |
| 预填配置后的模型流对象 | `"小明"` | 实际传入的值 |

类型提示不是值，不会替你找到函数，也不会把不同文件的同名变量自动连接起来。

### 3.2 函数也能作为参数传递

下面是可以独立运行的普通 Python 示例：

```python
def add(a, b):
    return a + b


def calculate(action):
    result = action(2, 3)
    return result


answer = calculate(action=add)
print(answer)
```

执行顺序：

1. `add` 取出函数本身，没有调用它。
2. `calculate(action=add)` 把这个函数传给形参 `action`。
3. `calculate` 内的 `action` 指向 `add`。
4. `action(2, 3)` 调用它，得到 `5`。
5. `return result` 把 `5` 交回调用者。
6. 最后由 `print(answer)` 显示 `5`。

函数可以接收数字，也可以接收函数；跨文件调用时同样如此。

### 3.3 app.py 中的 partial 做了什么

项目原写法：

```python
stream = partial(
    stream_chat,
    api_key=config.api_key,
    base_url=config.base_url,
    model=config.model,
)
```

`partial()` 创建的是一个可调用对象。它保存原来的 `stream_chat` 和预填参数；创建时不会发送模型请求。

为了学习，可把它理解成下面这个包装函数：

```python
def model_stream(messages, schemas):
    return stream_chat(
        messages=messages,
        tools=schemas,
        api_key=config.api_key,
        base_url=config.base_url,
        model=config.model,
    )
```

这是行为上的教学类比，不表示 `partial` 内部就是生成了这段源码。实际 `partial` 在创建时已经保存了传入的配置值。

包装函数用普通 `def`：它直接返回 `stream_chat(...)` 创建的异步生成器对象，不需要等待一个最终结果。

### 3.4 跨文件靠的是参数传递，不是变量自动共享

为了避开两个 `stream` 同名造成的困惑，可以在脑中把应用侧变量改叫 `model_stream`：

```python
# app.py 中的教学展开
model_stream = partial(
    stream_chat,
    api_key=config.api_key,
    base_url=config.base_url,
    model=config.model,
)

state = await run(
    task,
    stream=model_stream,
    tools=build_default_registry(config.workspace),
)
```

```python
# loop.py 中的结构示意
async def run(task, *, stream, tools):
    async for event in stream(state.messages, schemas):
        ...
```

`stream=model_stream` 左边是 `run()` 的参数名，右边是应用侧已有对象。`run()` 执行期间，局部参数 `stream` 引用这个传入对象，所以能调用它。双方的变量名无须相同。

### 3.5 两个位置参数怎样进入 stream_chat

循环中写的是：

```python
stream(state.messages, schemas)
```

由于 `stream` 是那个 `partial` 对象，它会转为调用原函数，其效果相当于：

```python
stream_chat(
    messages=state.messages,
    tools=schemas,
    api_key=预先保存的密钥,
    base_url=预先保存的地址,
    model=预先保存的模型名,
)
```

上面后三个名称是说明性占位，不是项目变量名。

| 本次提供的值 | stream_chat 中接收的参数 |
|---|---|
| `state.messages` | `messages` |
| `schemas` | `tools` |
| `partial` 预填的密钥 | `api_key` |
| `partial` 预填的地址 | `base_url` |
| `partial` 预填的模型名 | `model` |

因此，调用函数不一定要写它原来的名称；通过参数或变量保存了可调用对象，也能用那个变量调用。

## 4. chunk、StreamEvent、完整回答分别是什么

### 4.1 chunk 是本次取到的一包响应数据

```python
async for chunk in response:
    ...
```

`chunk` 是变量名，不是 Python 关键字。每轮循环从 `response` 取出一个 SDK 响应对象，赋给 `chunk`。

它不是单纯的字符串，可能携带正文片段、工具调用片段、用量或结束信息。有些包没有正文。分片不保证恰好是一个字、一个词、一个 token 或一句话。

当前代码中取正文的路径是：

```python
choice = chunk.choices[0]
delta = choice.delta
text_piece = delta.content
```

结构示意：

```text
chunk：本次的数据包
  └─ choices[0]：其中的第一个回答选项
       └─ delta：本次新增内容
            └─ content：本次新增的正文
```

### 4.2 StreamEvent 是项目统一的事件结构

```python
event = StreamEvent(kind="text_delta", text="你好")
```

`StreamEvent` 是类，`StreamEvent(...)` 调用类创建对象，`event` 保存这个对象。

| kind | 事件内容 |
|---|---|
| `text_delta` | 新增正文片段 |
| `reasoning_delta` | 新增推理文本片段 |
| `tool_call` | 累积完整的工具调用请求 |
| `usage` | token 用量 |
| `done` | 这一次模型响应结束及其结束原因 |

创建工具调用事件不会执行工具。创建正文事件不会打印正文。

### 4.3 一条 StreamEvent 不等于完整回答

例如接收：

```text
text_delta → "Python"
text_delta → "是一种"
text_delta → "编程语言。"
usage      → 用量信息
done       → 结束信息
```

把正文事件里的文本按顺序拼接，得到 `Python是一种编程语言。`。

还要区分两个“结束”：`done` 表示单次模型响应结束；如果结束原因为 `tool_calls`，Agent 会执行工具并进入下一轮，整个任务还没有结束。

## 5. types.py 中的类型注解与初始值

### 5.1 统一形式：变量名: 类型提示 = 初始值

```python
finish_reason: str | None = None
usage: Usage | None = None
tool_calls: dict[int, StreamEvent] = {}
```

去掉类型提示，初始化行为可以先理解为：

```python
finish_reason = None
usage = None
tool_calls = {}
```

| 写法 | 含义 |
|---|---|
| `str | None` | 值预期是字符串，或者 `None` |
| `Usage | None` | 值预期是 `Usage` 对象，或者 `None` |
| `dict[int, StreamEvent]` | 字典的键预期是整数，值预期是事件对象 |
| `= None` | 目前没有对应信息 |
| `= {}` | 目前是空字典 |

在这里这些是函数内部的局部变量，不是函数参数。每次真正开始执行 `stream_chat` 函数体时，都会创建本次调用自己的空字典。

类型注解通常不自动检查赋值是否合法；真正的运行检查仍需 `if`、`isinstance` 等代码。

### 5.2 Literal 描述预期的字符串取值

```python
kind: Literal[
    "text_delta", "reasoning_delta", "tool_call", "usage", "done"
]
```

表示 `kind` 预期使用列出的某种字符串。它主要帮助编辑器和类型检查工具，单凭注解不会在运行时拒绝其他字符串。

### 5.3 field(default_factory=dict) 为对象创建独立字典

```python
raw: dict[str, Any] = field(default_factory=dict)
```

含义：`raw` 是字符串键的字典，值可以是不同类型；未传入 `raw` 时，为新事件创建一个新的空字典。

只看这部分初始化行为，可理解为：

```python
def __init__(self, raw=None):
    if raw is None:
        self.raw = {}
    else:
        self.raw = raw
```

`default_factory=dict` 传递的是可调用对象 `dict`，让生成的初始化逻辑在需要时调用它。函数内部的 `tool_calls = {}` 与数据类字段的默认值位置不同，不要机械地把两种写法互换。

## 6. deepseek.py 的核心链路和当前状态

代码位置：[deepseek.py](D:/test/coding-agent/src/agent_ai/deepseek.py)

| 整理时的位置 | 负责的事情 |
|---|---|
| 第 16 行 `stream_chat` | 接收消息、工具说明和模型配置 |
| 第 25—27 行 | 初始化结束原因、用量、工具调用累积字典 |
| 第 29 行 | 创建并管理异步客户端 |
| 第 35 行 | 调用 `client.chat.completions.create(...)`，发送请求 |
| 第 44 行 | 逐包读取 `chunk` |
| 第 59 行 | 按 index 累积工具调用片段 |
| 第 80 行 | 读取并交出推理文本、正文片段 |
| 第 89 行起 | 校验结束信息及完整工具调用 |
| 第 107 行起 | 交出用量、完整工具调用和 done 事件 |

这些行号基于整理时的版本，后续修改会变化。

`messages` 是对话历史；入参 `tools` 是给模型看的工具说明列表，不是工具执行函数。函数内部另有 `tool_calls` 字典，用来累积模型请求的调用。

`async with` 管理客户端和响应流资源。`await create(...)` 得到可继续读取的响应流，不代表完整回答已全部接收。随后 `async for` 才不断读取。

处理分片时先读取用量，再判断是否有 `choices`。这样只有用量、没有回答选项的数据包也能被处理。

当前最新代码已经支持工具调用累积和完整调用事件输出。早先“工具调用下一步实现”的描述属于当时版本，不再代表整理时的文件状态。模型层仍不执行工具，也不在这里解析工具参数 JSON。

## 7. async、await、yield 能否全部换成普通写法

### 7.1 可以整体改写，但不能仅删除关键字

本轮问题的真实意思是“连同配套逻辑一起改为同步写法，是否仍能实现”，答案是可以。

例如可以采用同步客户端、普通 `for`，把事件存入列表，接收完后 `return events`。调用者也要改为普通调用和遍历。

但只去掉 `async def` 的 `async`，里面保留 `await`、`async for`、`async with`，会报语法错误。只去掉 `yield`，留下 `StreamEvent(...)`，也不会再把事件交给调用者。

### 7.2 四种动作要分清

| 动作 | 意义 |
|---|---|
| `StreamEvent(...)` | 创建对象 |
| `yield event` | 交出一条结果并暂停，以后可继续 |
| `return result` | 结束当前函数并返回结果 |
| `print(result)` | 显示结果 |

普通生成器小例子，可以独立运行：

```python
def pieces():
    yield "你"
    yield "好"


for text in pieces():
    print(text)
```

先交出 `你`，外面打印；继续读取时再交出 `好`。如果用 `return "你"`，函数在这里结束，后面不会再交出 `好`。

### 7.3 普通异步函数与异步生成器有区别

```python
async def get_result():
    return "你好"
```

通常通过 `result = await get_result()` 获取结果。

```python
async def get_events():
    yield "你"
    yield "好"
```

通过 `async for` 逐条消费。调用 `get_events()` 先创建异步生成器对象，函数体在开始读取它时执行。

项目的 `stream_chat` 属于后一种，因此不要写 `await stream_chat(...)` 来获取完整回答。

### 7.4 同步、流式、是否逐条交出是不同问题

同步代码也能用普通 `for` 逐包接收，并在循环内立刻打印。同步不等于必须等完整回答后才能显示。

如果选择把所有事件先存入列表、最后返回，那么调用者要等接收完成才能拿到列表。这是这种收集方式造成的，并不是所有同步实现都如此。

当前设计用异步方式等待网络，并通过 `yield` 把事件逐条交给外部调用者处理。`await` 等待时，当前函数不会提前执行下一行；其他已安排的任务才有机会运行。

## 8. 工具调用片段是怎样累积的

### 8.1 为什么按 index 存字典

```python
tool_calls: dict[int, StreamEvent] = {}
```

它是变量，不是参数。键是模型响应中的调用序号，值是该调用正在累积的事件对象。

```text
0 → 第一个工具调用的事件对象
1 → 第二个工具调用的事件对象
```

`index` 是本次响应内的分组依据；`tool_call_id` 是调用标识，后续工具结果用它对应模型的请求，两者作用不同。

### 8.2 遍历当前包中的片段

```python
for call in delta.tool_calls or []:
    ...
```

基础展开：

```python
if delta.tool_calls:
    calls_in_this_chunk = delta.tool_calls
else:
    calls_in_this_chunk = []

for call in calls_in_this_chunk:
    ...
```

`delta.tool_calls` 是 SDK 当前包的数据，`tool_calls` 是自己维护的累积字典。

### 8.3 校验片段标识

```python
if type(call.index) is not int or call.index < 0:
    raise ValueError("工具调用 index 必须是非负整数。")

if call.type not in (None, "function"):
    raise ValueError("只支持 function 工具调用。")
```

序号必须是非负整数；不是整数时，`or` 短路，不继续比较 `< 0`。`type(x) is int` 也排除布尔值。

允许 `call.type` 为 `None`，是因为后续片段可能只包含新增参数，不重复提供类型。

### 8.4 第一次遇到序号才创建对象

```python
if call.index not in tool_calls:
    tool_calls[call.index] = StreamEvent(
        kind="tool_call",
        tool_call_index=call.index,
    )

event = tool_calls[call.index]
```

已有序号继续使用原对象，避免清空之前的内容。

`event = tool_calls[call.index]` 没有复制对象。`event` 与字典中那个值引用同一个对象；后面修改 `event.tool_args_raw`，字典中对象的属性也随之变化。

### 8.5 追加字符串，不在中途解析

```python
if call.id:
    event.tool_call_id += call.id

if call.function is not None:
    if call.function.name:
        event.tool_name += call.function.name
    if call.function.arguments:
        event.tool_args_raw += call.function.arguments
```

`call.function` 是描述工具调用的数据对象，不是正在执行 Python 函数。

`+=` 在这里表示字符串拼接：

```python
event.tool_args_raw = event.tool_args_raw + call.function.arguments
```

例如同一调用收到两段：

```text
第一次：{"path": "
第二次：README.md"}
完整值：{"path": "README.md"}
```

第一段不是完整 JSON，因此先累积字符串。代码在响应结束、验证完整调用后才交出 `tool_call` 事件；JSON 解析放在 `loop.py`。

## 9. loop.py 的核心代码在哪里

文件：[loop.py](D:/test/coding-agent/src/agent_core/loop.py)

| 整理时的位置 | 核心动作 |
|---|---|
| 第 19 行 `run` | 接收任务、模型流、工具及运行限制 |
| 第 35 行 | 创建状态，将用户任务放进消息列表 |
| 第 38 行 | 外层循环，每轮调用一次模型 |
| 第 48 行 | 消费模型响应事件 |
| 第 87—104 行 | 把这一轮 assistant 消息加入历史 |
| 第 106 行 | 正常完成时标记状态并返回 |
| 第 111 行 | 逐个处理工具调用 |
| 第 118—125 行 | 解析参数、查找工具、检查字段、执行工具 |
| 第 143 行 | 把工具结果追加到消息历史 |
| 第 152 行 | 达到最大轮数后记录停止原因并返回 |

先沿着 `38 → 48 → 125 → 143 → 回到 38` 阅读，再补校验分支。

### 9.1 两层循环不是同一件事

```python
for step in range(1, max_steps + 1):
    try:
        async for event in stream(state.messages, schemas):
            ...
    except Exception as exc:
        ...
```

外层 `step` 是模型调用轮次；内层 `event` 是这一轮响应中的事件。

```text
第一轮 step
  进入 try → 调用一次模型 → 处理多条 event
  响应完整结束 → 执行工具并保存结果
第二轮 step
  再进入 try → 再调用一次模型 → 处理多条 event
```

收到下一条事件不会重新调用一次模型。每轮会重置 `text`、`reasoning`、`calls` 等临时收集变量；`state.messages` 继续保存已有对话历史。

### 9.2 模型调用有两个位置层次

`loop.py` 的调度位置：

```python
async for event in stream(state.messages, schemas):
```

`deepseek.py` 中实际发请求的位置：

```python
response = await client.chat.completions.create(...)
```

前者使用注入的可调用对象，后者执行具体 API 请求。

## 10. try、except Exception as exc 是什么意思

```python
try:
    ...
except Exception as exc:
    state.stop_reason = f"model_error:{type(exc).__name__}"
    return state
```

`try` 尝试执行其中的代码；如果发生属于 `Exception` 或其子类的异常，就进入此 `except`。`exc` 是捕获到的异常对象。

| 部分 | 意义 |
|---|---|
| `except` | 处理符合条件的异常 |
| `Exception` | 指定捕获范围，包含大多数常见程序异常 |
| `as exc` | 将异常对象绑定到变量 `exc` |
| `type(exc).__name__` | 异常类型的名称，例如 `ValueError` |
| `str(exc)` 或 `f"{exc}"` | 异常的具体说明 |

可独立运行的小例子：

```python
try:
    value = int("你好")
except Exception as exc:
    print(type(exc).__name__)
    print(str(exc))
```

这里捕获 `ValueError`。`exc` 可以换名为 `error`，后面的引用同步修改即可。

进入 `try` 不代表内部所有语句一定执行完；异常会中断当前正常路径。`loop.py` 外层模型处理的 `except` 最后 `return state`，结束整个 `run()`。

工具处理还有另一层 `try/except`：它把解析或执行异常转换成失败的 `ToolResult`，通常会把错误加入历史，让后续模型有机会调整调用。不要把内外两处异常处理的效果混在一起。

## 11. 工具执行前的每一步分别是什么

原片段：

```python
arguments = json.loads(call.tool_args_raw)
if not isinstance(arguments, dict):
    raise ValueError("工具参数必须是 JSON 对象。")

tool = tools.get(call.tool_name)
allowed = set(tool.parameters.get("properties", {}))
if set(arguments) - allowed:
    raise ValueError("工具参数包含未声明的字段。")

result = await tool.execute(**arguments)
```

这些名称不是一组 Agent 工具：`json.loads`、`isinstance`、`set` 等是 Python 提供的函数或方法。真正的工具是从注册表取出的 `Tool` 对象，例如 `read`、`edit`、`bash`。

### 11.1 json.loads：字符串转 Python 数据

假设：

```python
call.tool_name = "read"
call.tool_args_raw = '{"path": "README.md", "limit": 10}'
```

解析后：

```python
arguments = {"path": "README.md", "limit": 10}
```

`json.loads` 的返回值不一定是字典，合法 JSON 也能表示列表或数字，所以还需要 `isinstance(arguments, dict)`。

### 11.2 tools.get：按名称取出注册工具

```python
tool = tools.get(call.tool_name)
```

这里 `tools` 是 `ToolRegistry`。取出工具对象不会执行工具；名称不存在时，该注册表方法会抛出异常。

### 11.3 字典 get 与注册表 get 不是同一个方法

```python
properties = tool.parameters.get("properties", {})
allowed = set(properties)
```

这里 `tool.parameters` 是字典，其 `.get("properties", {})` 表示：找到这个键就取对应值，没有就使用 `{}`。

`set(字典)` 取字典的键，形成集合。例如：

```python
allowed = {"path", "offset", "limit"}
```

### 11.4 集合相减检查多余字段

```python
extra = set(arguments) - allowed
if extra:
    raise ValueError("工具参数包含未声明的字段。")
```

例如：

```python
{"path", "limit"} - {"path", "offset", "limit"}
# 空集合，没有多余字段

{"path", "abc"} - {"path", "offset", "limit"}
# {"abc"}，有多余字段
```

这一步只检查有没有未声明的参数名，不等于已经完整验证 Schema 的所有要求。缺少参数、具体值是否合法等，仍需执行函数或其他实际校验处理。

### 11.5 **arguments：把字典展开成关键字参数

```python
result = await tool.execute(**arguments)
```

在本例中相当于：

```python
result = await tool.execute(
    path="README.md",
    limit=10,
)
```

这一行才真正调用工具，等待执行结果，并把 `ToolResult` 保存到 `result`，不会自动打印。

### 11.6 工具结果如何回到模型

```python
state.messages.append({
    "role": "tool",
    "tool_call_id": call.tool_call_id,
    "content": result.to_message(),
})
```

`result.to_message()` 返回给模型看的文字。它是方法调用，不是打印。下一轮模型请求使用更新后的 `state.messages`，因此能看到工具执行结果。

## 12. 为什么停止后还要为剩余工具创建 ToolResult

```python
for call in calls:
    if state.stop_reason:
        result = ToolResult(
            False,
            f"调用未执行：运行已停止（{state.stop_reason}）。",
        )
    else:
        ...
```

`if state.stop_reason` 在停止原因为非空字符串时进入分支。

`ToolResult(False, content)` 中位置参数与字段顺序对应，等价于：

```python
result = ToolResult(
    ok=False,
    content=f"调用未执行：运行已停止（{state.stop_reason}）。",
)
```

这里仅创建一个“未执行”的结果对象，不会运行工具，也不会打印。

例如一轮请求三个工具，第一个需要审批，于是设置 `state.stop_reason = "requires_approval"`。第二、第三个调用仍会在这个循环中被处理，但只生成跳过结果。

原因是前面的 assistant 消息已经记录了这些调用，后面给每个调用补上对应结果，使消息配对完整；这批处理完后再返回停止状态。

## 13. 为什么扩展 ASK_PATTERNS，顺序能否调整

### 13.1 实际新增的是 Windows 删除命令匹配

```python
re.compile(r"\b(?:del|erase|rmdir|rd|remove-item)\b")
```

原有 `rm` 规则无法覆盖这些 Windows 命令名，所以新增这一条，让它们进入审批分支。`Remove-Item` 的大小写由匹配前的 `.casefold()` 统一处理。

这个改动是增加覆盖范围，不是在运行时替换命令中的文字。保留原 `ASK_PATTERNS`，只增加这一行即可。

### 13.2 三种顺序要区分

| 改动位置 | 能否调整 | 原因 |
|---|---|---|
| 同一 ASK 元组内的规则先后 | 可以 | 匹配任一规则都返回 ASK |
| DENY 和 ASK 两个常量在文件中的定义先后 | 可以 | 名称不同，使用时都已定义即可 |
| `check_command` 内 DENY 与 ASK 检查循环的先后 | 应保持先 DENY 后 ASK | 重叠匹配时，先执行的 return 决定结果 |

例如 `rm -rf /` 同时匹配拒绝规则和宽泛的 `rm` 审批规则；应先按拒绝规则返回 DENY。

### 13.3 曾经出现的修改错误与当前状态

本轮曾把原 `DENY_PATTERNS` 替换成另一个 `ASK_PATTERNS`，形成重复定义，导致后一个覆盖前一个，同时缺少 `DENY_PATTERNS`。

整理时重新核对：目前文件已恢复独立的 `DENY_PATTERNS` 与 `ASK_PATTERNS`，Windows 规则在 ASK 组内。这是历史错误复盘，不是对当前文件仍有该错误的判断。

## 14. 为什么修改 test_bash.py 的参数化数据

原测试只覆盖 `rm -rf /` 和 `uv add rich`。如果实现漏掉 Windows 删除命令，这两个案例仍可能通过，所以新增对应案例。

```python
@pytest.mark.parametrize(
    "command,decision",
    [
        ("rm -rf /", "deny"),
        ("uv add rich", "ask"),
        ("del notes.txt", "ask"),
        ("erase notes.txt", "ask"),
        ("rmdir /s /q cache", "ask"),
        ("rd /s /q cache", "ask"),
        ("Remove-Item notes.txt", "ask"),
    ],
)
```

含义：pytest 用每组数据分别运行同一个测试，总计 7 个案例。元组第一个值传给 `command`，第二个传给 `decision`。

`"ask"` 是预期值，不会使业务代码自动返回 ASK。实际返回值由代码计算，再由断言比较。

测试临时替换启动进程函数：

```python
async def must_not_start(*args, **kwargs):
    pytest.fail("被拦截的命令不应启动进程")
```

如果工具试图启动被拦截命令，就立即失败。因此这个测试既检查分类，也检查在启动进程前已经拦截。替换的是测试期间的进程启动函数，不是要求你实际运行这些删除命令。

当前测试还对 ASK 检查 `result.meta["requires_approval"] is True`。这验证审批标记，不代表已经实现人工审批界面。

## 15. 容易混淆的名称速查

| 名称 | 是什么 | 是否直接执行工具或打印 |
|---|---|---|
| `StreamFn` | 可调用对象的类型说明 | 否 |
| `stream` | 在 app 中是局部变量，在 run 中是接收对象的参数 | 取出名称不会；加括号才调用 |
| `stream_chat` | 模型流函数本身 | 仅引用不会执行 |
| `stream_chat(...)` | 创建异步生成器对象 | 函数体由后续异步迭代驱动 |
| `response` | SDK 响应流对象 | 由迭代读取 |
| `chunk` | 当前收到的 SDK 数据包 | 否 |
| `StreamEvent` | 项目事件类 | 否 |
| `StreamEvent(...)` | 创建事件对象 | 不执行工具、不打印 |
| `event` | 循环当前收到或取出的事件对象 | 读取属性本身不执行工具 |
| `delta.tool_calls` | 当前 SDK 分片里的工具调用信息 | 否 |
| `tool_calls` | deepseek.py 按 index 累积调用的字典 | 否 |
| `calls` | loop.py 本轮收集的完整调用列表 | 否 |
| `tools` | 在 stream_chat 中是说明列表，在 run 中是工具注册表 | 需结合所在函数判断 |
| `schemas` | 从注册表生成的工具说明列表 | 只用于告诉模型工具定义 |
| `tool` | 根据名称取出的 Tool 对象 | 取出对象不执行 |
| `tool.execute(...)` | 调用工具执行函数 | 等待后得到 ToolResult |
| `result.to_message()` | 返回给模型看的结果文字 | 不打印 |
| `return state` | 把运行状态交给调用者并结束 run | 不打印 |

## 16. 自测：先回答，再核对

### 16.1 问题

1. app.py 的对象为什么能在 loop.py 中使用？是 StreamFn 把它连接起来的吗？
2. `stream=stream` 左边和右边分别是什么？它们必须同名吗？
3. `partial(stream_chat, api_key=...)` 是否已经发出了模型请求？
4. `stream(state.messages, schemas)` 的两个位置参数分别进入 stream_chat 的哪个参数？
5. chunk、StreamEvent、完整回答有什么区别？
6. 收到下一条 event，是否意味着再调用了一次模型？
7. `yield`、`return`、`print` 各负责什么？能否只用 return 替换每个 yield？
8. `tool_calls: dict[int, StreamEvent] = {}` 是参数、类型还是变量初始化？
9. `event = tool_calls[0]` 创建了副本吗？
10. 为什么工具参数先拼字符串，接收完整后再解析 JSON？
11. `except Exception as exc` 的 exc 是异常类型还是异常对象？
12. `tools.get(...)` 与 `tool.parameters.get(...)` 是同一个方法吗？
13. 哪一行真正执行工具？`**arguments` 在做什么？
14. 一次响应的 done 事件是否意味着整个 Agent 任务一定结束？
15. 为什么 DENY 检查应放在 ASK 前面？

### 16.2 核对答案

1. 通过调用 run 时传递参数；StreamFn 只提供类型提示。
2. 左边是形参名，右边是现有对象；右侧变量可以换名。
3. 没有。它保存原函数和预填值；后续调用并开始消费异步生成器才执行请求逻辑。
4. `state.messages` 进入 messages，schemas 进入 tools。
5. chunk 是 SDK 数据包；StreamEvent 是项目事件；完整正文由正文事件的 text 顺序拼接得到。
6. 不是。内层循环消费一轮响应的多条事件，外层 step 才控制模型调用轮次。
7. yield 逐条交出并可继续；return 结束函数；print 显示。直接替换会改变或破坏原行为。
8. 是带类型提示的局部变量初始化，初始值为空字典。
9. 没有，两个名称引用同一事件对象。
10. 中间片段可能不是合法 JSON；完整后才适合解析。
11. 是捕获到的异常对象；`type(exc)` 才是其类型。
12. 不是，一个属于 ToolRegistry，一个属于字典。
13. `result = await tool.execute(**arguments)`；双星号把字典展开成关键字参数。
14. 不一定，tool_calls 表示还要执行工具并可能进入下一轮。
15. 同一命令可能同时命中两组规则，先返回的分类生效，拒绝应优先。

## 17. 回到项目时的复习顺序与事实边界

推荐按下面顺序重新读：

1. [app.py 第 22 行](D:/test/coding-agent/src/coding_agent/app.py:22)：对象创建、partial 预填和参数传递。
2. [loop.py 第 48 行](D:/test/coding-agent/src/agent_core/loop.py:48)：从哪个参数调用模型流。
3. [deepseek.py 第 16 行](D:/test/coding-agent/src/agent_ai/deepseek.py:16)：输入如何变为模型请求和事件。
4. [types.py](D:/test/coding-agent/src/agent_ai/types.py)：每个事件对象里保存了什么。
5. [loop.py 第 118 行](D:/test/coding-agent/src/agent_core/loop.py:118)：事件里的参数怎样转为真实工具调用。
6. [loop.py 第 143 行](D:/test/coding-agent/src/agent_core/loop.py:143)：工具结果怎样进入下一轮消息。

本次整理重新读取了上述代码，但没有修改项目源码，没有发送真实模型请求，也没有重新运行测试。先前记录的测试通过数量属于当时运行结果，不能当作当前版本的全部测试结论。

本轮学习中已有的关键习惯继续保留：遇到代码先问“现在保存的是什么对象”“有没有调用”“结果交给了谁”“有没有打印”。需要自己修改时，再根据具体文件与位置操作；笔记中的基础展开优先用于理解，不要求照搬替换。
