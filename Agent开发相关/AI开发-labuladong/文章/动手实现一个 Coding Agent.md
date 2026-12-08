> 原文：[https://labuladong.online/zh/ai-coding/basics/coding-agent/](https://labuladong.online/zh/ai-coding/basics/coding-agent/)

# 动手实现一个 Coding Agent

> 一句话总结 把调用模型的代码放进一个循环，模型每调用一次工具，就把结果追加到上下文里，再让它决定下一步，直到它不再调用工具，这就是 Agent。给它读写文件和执行命令的工具，它就能自己写代码、修 bug。

[实现 AI chatbot](https://labuladong.online/zh/ai-coding/basics/ai-chatbot/) 那篇实现了一个带工具的聊天机器人，它能自动判断什么时候该调用天气查询工具。

你可能已经意识到了：这个 chatbot 能自己决定是否调用工具，是不是已经算 Agent 了？

广义上说确实算，但它有一个关键限制，让它还够不上真正的 Agent。这篇文章就从这个限制出发，把 chatbot 改造成一个能自主写代码、修 bug 的编程 Agent。改动不大，核心就一行。

## chatbot 的局限

回顾 chatbot 第二版的核心逻辑：

```
while True:
    user_input = input("你: ")
    messages.append({"role": "user", "content": user_input})

    response = client.chat.completions.create(
        model="deepseek-flash", messages=messages, tools=tools,
        extra_body={"thinking": {"type": "disabled"}}
    )
    assistant_message = response.choices[0].message

    # 模型决定调用工具
    if assistant_message.tool_calls:
        # 执行工具，把结果塞回上下文
        ...
        # 再调一次模型，生成最终回答
        response = client.chat.completions.create(...)
        assistant_message = response.choices[0].message

    messages.append({"role": "assistant", "content": assistant_message.content})
    print(f"AI: {assistant_message.content}")
```

看到问题了吗？模型只有**一次**调用工具的机会。调完工具拿到结果后，就必须直接生成文本回复了。

如果任务需要多个步骤呢？比如你说「buggy.py 里有个 bug，帮我修一下，改完跑个测试确认」，这需要连续三步：读文件看代码 → 写文件改 bug → 执行命令跑测试。我们的 chatbot 只能调一次工具就得交卷，后面的步骤做不了。

这就是 chatbot 和 Agent 的核心区别。chatbot 是一问一答，Agent 能**自主循环执行多个步骤**，直到任务完成。

实际上，只有最早期的 chatbot 存在只能调用一次工具的问题。随着 AI 技术的发展，**现在的网页 chatbot 已经是功能强大的 Agent 了**。

比如网页版 chatGPT，你会发现对话中它可以多次调用搜索工具，甚至可以在它的云端环境中编写运行 python 代码。

所以现实中网页上的 chatbot 和你本地安装的 coding agent 的主要区别就是运行环境不同。前者在云端，后者在本地，可以直接修改你电脑上的文件。

我们这里对 chatbot 和 agent 做区分，主要是为了让难度循序渐进，方便大家理解。

## Agent Loop

解决办法非常简单：**把 `if` 改成 `while`**。

```
while True:
    user_input = input("你: ")
    messages.append({"role": "user", "content": user_input})

    # Agent 循环：模型持续思考和行动，直到它决定停下来
    while True:
        response = client.chat.completions.create(
            # 通过 reasoning_effort 开启思考模式
            model="deepseek-flash", messages=messages, tools=tools,
            extra_body={"reasoning_effort": "high"}
        )
        assistant_message = response.choices[0].message

        # assistant 消息先追加到上下文
        messages.append(assistant_message)

        # assistant 消息可以同时带文本和工具调用
        if assistant_message.content:
            # 这轮模型说的话先显示出来
            print(f"AI: {assistant_message.content}\n")

        # 模型不再请求工具调用，说明它完成任务了，退出循环
        if not assistant_message.tool_calls:
            break

        # 依次执行模型想要调用的工具
        for tool_call in assistant_message.tool_calls:
            args = json.loads(tool_call.function.arguments)
            func = tool_functions[tool_call.function.name]
            result = func(**args)
            print(f"  [工具] {tool_call.function.name}({args})")
            # 将工具调用的结果追加到上下文
            messages.append({
                "role": "tool",
                "tool_call_id": tool_call.id,
                "content": result
            })
        # 下一轮循环，模型看到工具结果后决定之后的操作
```

内层的 `while True` 就是 Agent 的核心。每次拿到工具结果后，模型可以选择继续调用更多工具，也可以直接输出文本回复结束循环。什么时候停下来，完全由模型自己决定。

这正是 [LLM 和 Agent 原理](https://labuladong.online/zh/ai-coding/basics/llm-and-agent/) 里那段 Agent 伪代码的真实版本：

```
while 任务未完成:
    模型根据当前上下文思考下一步
    if 需要使用工具:
        执行工具，结果追加到上下文
    else:
        输出最终结果，退出循环
```

现在有了 Agent 的骨架，要实现一个真正的编程 Agent，得装上读文件、写文件、执行命令这三个核心能力。

## 给 Agent 装上编程工具

编程 Agent 最基础的三个工具：`read_file`（读文件）、`write_file`（写文件）、`run_command`（执行命令）。有了这三个，它就能读代码、改代码、跑测试。

工具描述的格式和 chatbot 里的天气工具一样，用 JSON 告诉模型每个工具的名称、用途和参数：

```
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
    {
        "type": "function",
        "function": {
            "name": "write_file",
            "description": "将内容写入指定文件（会覆盖已有内容）",
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {"type": "string", "description": "文件路径"},
                    "content": {"type": "string", "description": "要写入的内容"}
                },
                "required": ["path", "content"]
            }
        }
    },
    {
        "type": "function",
        "function": {
            "name": "run_command",
            "description": "执行一条 shell 命令并返回输出结果",
            "parameters": {
                "type": "object",
                "properties": {
                    "command": {"type": "string", "description": "要执行的命令"}
                },
                "required": ["command"]
            }
        }
    }
]
```

工具的实现都是简单的 Python 函数：

```
import subprocess

def read_file(path):
    try:
        with open(path, "r", encoding="utf-8") as f:
            return f.read()
    except FileNotFoundError:
        return f"错误：文件 {path} 不存在"

def write_file(path, content):
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)
    return f"已写入 {path}"

def run_command(command):
    try:
        result = subprocess.run(
            command, shell=True, capture_output=True, text=True, errors="replace", timeout=10
        )
        output = result.stdout
        # shell 惯例：返回码 0 表示成功，非 0 表示出错
        if result.returncode != 0:
            output += f"\n[错误] {result.stderr}"
        return output or "(无输出)"
    except subprocess.TimeoutExpired:
        return "[错误] 命令执行超时（10秒）"

tool_functions = {
    "read_file": read_file,
    "write_file": write_file,
    "run_command": run_command,
}
```

`read_file` 和 `write_file` 就是标准的文件读写。`run_command` 稍微复杂一点：`subprocess.run` 是 Python 标准库里执行外部命令的函数，`shell=True` 让它通过 shell 解释器执行命令字符串，`capture_output=True` 捕获命令的输出和错误信息，`text=True` 让返回结果是字符串而不是原始字节。超时设为 10 秒，超时后返回错误提示而不是让程序崩掉。

## 实现一个编程 Agent

把工具、实现和 Agent 循环拼在一起就是完整的编程 Agent。保存为 `agent.py`：

```
import json
import os
import subprocess
from openai import OpenAI

API_KEY = os.environ.get("API_KEY")
BASE_URL = os.environ.get("BASE_URL")
if not API_KEY or not BASE_URL:
    raise RuntimeError("请先设置环境变量 API_KEY 和 BASE_URL")

client = OpenAI(api_key=API_KEY, base_url=BASE_URL)

# --- 工具描述 ---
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
    {
        "type": "function",
        "function": {
            "name": "write_file",
            "description": "将内容写入指定文件（会覆盖已有内容）",
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {"type": "string", "description": "文件路径"},
                    "content": {"type": "string", "description": "要写入的内容"}
                },
                "required": ["path", "content"]
            }
        }
    },
    {
        "type": "function",
        "function": {
            "name": "run_command",
            "description": "执行一条 shell 命令并返回输出结果",
            "parameters": {
                "type": "object",
                "properties": {
                    "command": {"type": "string", "description": "要执行的命令"}
                },
                "required": ["command"]
            }
        }
    }
]

# --- 工具实现 ---
def read_file(path):
    try:
        with open(path, "r", encoding="utf-8") as f:
            return f.read()
    except FileNotFoundError:
        return f"错误：文件 {path} 不存在"

def write_file(path, content):
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)
    return f"已写入 {path}"

def run_command(command):
    try:
        result = subprocess.run(
            command, shell=True, capture_output=True, text=True, errors="replace", timeout=10
        )
        output = result.stdout
        # shell 惯例：返回码 0 表示成功，非 0 表示出错
        if result.returncode != 0:
            output += f"\n[错误] {result.stderr}"
        return output or "(无输出)"
    except subprocess.TimeoutExpired:
        return "[错误] 命令执行超时（10秒）"

tool_functions = {
    "read_file": read_file,
    "write_file": write_file,
    "run_command": run_command,
}

# --- Agent 主循环 ---
SYSTEM_PROMPT = """你是一个编程助手。你可以读写文件和执行命令来帮用户完成编程任务。
工作流程：先理解需求，写代码，然后运行验证。如果发现错误就修复并重新运行，直到确认正确。"""

messages = [{"role": "system", "content": SYSTEM_PROMPT}]
print("编程 Agent 已启动，输入任务开始，输入 q 退出\n")

while True:
    user_input = input("你: ")
    if user_input.strip() == "q":
        break

    messages.append({"role": "user", "content": user_input})

    # Agent 循环
    while True:
        response = client.chat.completions.create(
            model="deepseek-flash",
            messages=messages,
            tools=tools,
            # 开启思考模式，让模型每一步决策前先推理
            extra_body={"reasoning_effort": "high"}
        )
        assistant_message = response.choices[0].message

        # 不管这轮是否调用工具，assistant 消息都要先追加到上下文
        messages.append(assistant_message)

        # assistant 消息可以同时带文本和工具调用，这轮模型说的话先显示出来
        if assistant_message.content:
            print(f"AI: {assistant_message.content}\n")

        # 模型不再请求工具调用，说明它准备好回复了，退出循环
        if not assistant_message.tool_calls:
            break

        # 模型可能请求多个工具，依次执行
        for tool_call in assistant_message.tool_calls:
            args = json.loads(tool_call.function.arguments)
            func = tool_functions[tool_call.function.name]
            result = func(**args)
            # 打印工具调用过程，方便观察 Agent 的行为
            print(f"  [工具] {tool_call.function.name}({args})")
            # 只打印前 200 个字符，避免大文件输出刷屏
            print(f"  [结果] {result[:200]}")
            messages.append({
                "role": "tool",
                "tool_call_id": tool_call.id,
                "content": result
            })
```

[DeepSeek API Key](https://labuladong.online/zh/ai-coding/basics/api-and-apikey/) 通过环境变量注入，然后运行脚本：

```
export API_KEY="你的 API Key"
export BASE_URL="https://api.deepseek.com"
python agent.py
```

和 chatbot v2 对比一下，结构变化其实很小：System Prompt 换成了编程相关的设定，工具从查天气变成了读写文件和执行命令，核心逻辑就是 `if` 变 `while`。

### 为什么要开思考模式

你可能注意到了，相比 chatbot 的 `extra_body={"thinking": {"type": "disabled"}}`，这里换成了 `extra_body={"reasoning_effort": "high"}`。模型还是同一个 `deepseek-flash`，但行为不一样了：每次回答前会先把推理过程写出来，再给答案。

[LLM 和 Agent 原理](https://labuladong.online/zh/ai-coding/basics/llm-and-agent/) 讲过思维链的概念，让模型先「想一想」再开口，准确率会高很多。`reasoning_effort` 是 DeepSeek 的思考强度参数，`high` 是日常推理够用的档位，遇到特别复杂的任务可以传 `"max"`。

对 Agent 场景来说，开思考的区别特别明显。Agent 每一轮都要做决策：该调哪个工具？参数传什么？拿到结果后是继续还是停？

不开思考时模型直接蹦出答案，容易草率。开了思考它会先盘算一遍再行动，每一步的决策质量都更高。反映到实际效果上，你会发现它会主动加参数校验、多跑几组边界测试，而不是写个最简版本就交差。

这个 Agent 的 `run_command` 工具能执行任意 shell 命令，学习用途没问题，但别在重要的环境里跑。真实的编程 Agent 会做安全限制，比如沙箱隔离、命令白名单等，我们会在 [Claude Code 的权限检查是怎么实现的](https://labuladong.online/zh/ai-coding/claude-code/permission-check/) 介绍。

另外，Agent 循环也没有设轮次上限，如果模型陷入「改代码 → 报错 → 再改 → 又报错」的死循环，API 费用会一直产生。实际使用时建议加一个最大轮次限制，比如最多 20 轮。后面介绍 [Agent SDK](https://labuladong.online/zh/ai-coding/basics/agent-sdk/) 会看到这些问题的解决方案。

### 启动 Agent！

先试试让它从零写一个程序。输入任务：「写一个 Python 程序 fib.py，接收命令行参数 n，输出第 n 个斐波那契数，然后测试 n=10 的结果是否正确」

```
编程 Agent 已启动，输入任务开始，输入 q 退出

你: 写一个 Python 程序 fib.py，接收命令行参数 n，输出第 n 个斐波那契数，然后测试 n=10 的结果是否正确

AI: 好的，我来写这个程序。

  [工具] write_file({'path': 'fib.py', 'content': 'import sys\n\ndef fib(n):\n    if n <= 1:\n        return n\n    a, b = 0, 1\n    for _ in range(2, n + 1):\n        a, b = b, a + b\n    return b\n\nif __name__ == "__main__":\n    n = int(sys.argv[1])\n    print(fib(n))\n'})
  [结果] 已写入 fib.py

AI: 现在测试 n=10：

  [工具] run_command({'command': 'python fib.py 10'})
  [结果] 55

AI: 已完成！fib.py 已创建并通过测试。运行 python fib.py 10 输出 55，
这是正确的第 10 个斐波那契数（序列：0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55）。
```

模型自己决定了两步操作：先写文件，再执行命令验证。两步之间没有等你的指令，全是模型在 `while` 循环里自主推进的。

再试试修 bug。先用任意文本编辑器在同一目录下创建一个有问题的程序：

```
# buggy.py
def add(a, b):
    return a - b  # 故意写错：加法写成了减法

print(add(3, 5))
```

然后让 Agent 修：

```
你: buggy.py 里有个 bug，帮我修一下，改完跑一下确认

AI: 让我先看看 buggy.py 的内容。

  [工具] read_file({'path': 'buggy.py'})
  [结果] def add(a, b):
    return a - b  # 故意写错：加法写成了减法

print(add(3, 5))

AI: 找到了，add 函数把加法写成了减法，我来修复。

  [工具] write_file({'path': 'buggy.py', 'content': 'def add(a, b):\n    return a + b\n\nprint(add(3, 5))\n'})
  [结果] 已写入 buggy.py

AI: 改完了，运行确认一下：

  [工具] run_command({'command': 'python buggy.py'})
  [结果] 8

AI: 已修复！add 函数原来写的是 a - b，改成了 a + b。运行确认 add(3, 5) = 8，结果正确。
```

读文件 → 发现问题 → 改文件 → 跑验证，四步连续执行，中间不需要你干预。这就是 Agent 循环的威力：模型自己决定下一步做什么，做完看结果，不满意就继续。

### 上下文的变化过程

修 bug 这个例子里，`messages` 列表经历了这样的变化：

```
[
    {"role": "system", "content": "你是一个编程助手..."},
    {"role": "user", "content": "buggy.py 里有个 bug，帮我修一下..."},

    # 第一轮：模型决定先读文件（省略了 id、type 等字段，只保留关键结构）
    # assistant 消息可以同时带 content 和 tool_calls
    {"role": "assistant", "content": "让我先看看 buggy.py 的内容。", "tool_calls": [
        {"id": "call_1", "type": "function", "function": {"name": "read_file", "arguments": '{"path":"buggy.py"}'}}
    ]},
    {"role": "tool", "tool_call_id": "call_1", "content": "def add(a, b):\n    return a - b\n..."},

    # 第二轮：看到代码后，模型决定写文件修复
    {"role": "assistant", "content": "找到了，add 函数把加法写成了减法，我来修复。", "tool_calls": [
        {"id": "call_2", "type": "function", "function": {"name": "write_file", "arguments": '{"path":"buggy.py","content":"..."}'}}
    ]},
    {"role": "tool", "tool_call_id": "call_2", "content": "已写入 buggy.py"},

    # 第三轮：修完后，模型决定跑一下确认
    {"role": "assistant", "content": "改完了，运行确认一下：", "tool_calls": [
        {"id": "call_3", "type": "function", "function": {"name": "run_command", "arguments": '{"command":"python buggy.py"}'}}
    ]},
    {"role": "tool", "tool_call_id": "call_3", "content": "8"},

    # 第四轮：看到输出正确，模型认为任务完成，只有 content 没有 tool_calls
    {"role": "assistant", "content": "已修复！add 函数..."}
]
```

和 chatbot 的单次工具调用对比，结构完全一样，只是轮次更多了。每一轮都是「模型输出 → 工具结果」这样的配对，不断追加到上下文里。模型每次都能看到之前所有的操作和结果，这就是它能做出连贯决策的原因。

你也能直观感受到上下文在快速增长。每一轮工具调用都要往里追加内容，任务越复杂，消耗的 token 越多。这就是为什么 [LLM 和 Agent 原理](https://labuladong.online/zh/ai-coding/basics/llm-and-agent/) 强调上下文窗口大小很重要：窗口太小的话，Agent 跑几轮就把空间耗尽，前面的信息被截断，就「失忆」了。

## 这和 Claude Code 差多远？

我们这个 Agent 大约 80 行代码，Claude Code 的代码量是几个数量级的差距。但核心结构是一样的：模型 + 工具 + 循环。差距在工程细节上。

首先是能力面更广。我们只有 3 个工具，真实的 Agent 有几十个，搜索代码、浏览网页、管理 Git 都不在话下。System Prompt 也不是我们这两句话的水平，而是几千字的详细行为规范。[LLM 和 Agent 原理](https://labuladong.online/zh/ai-coding/basics/llm-and-agent/) 讲的 Skills 也是类似的思路：把领域专业知识写成文档，按需加载到上下文里引导模型行为。

其次是工程上更扎实。我们的 `messages` 列表只增不减，聊久了必然撑爆，真实的 Agent 会做上下文压缩，把早期对话总结成摘要来腾出空间。错误处理也是，我们的 Agent 遇到超时或格式异常大概率直接崩掉，真实的 Agent 有完善的重试和恢复机制。

但这些都是量的差别，不是质的差别。理解了这 80 行代码背后的逻辑，你就理解了所有编程 Agent 的内核。

## 回顾

三篇文章走下来，从 LLM 的概率预测原理，到动手写聊天机器人，再到把它改造成编程 Agent，完整的路径就这些了。

核心概念就几个：LLM 是概率模型，一个 token 一个 token 往外蹦。上下文窗口是它的全部「记忆」。System Prompt 塑造它的行为。Tool Use 给它装上手脚。把这些放进一个 `while` 循环，就是 Agent。

所有「智能」都来自同一个机制：在上下文里组织好信息，让模型去预测下一个 token。没有魔法，没有黑盒。你现在完全可以自己搭一个 Agent，用它来解决你自己的问题。
