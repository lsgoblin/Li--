> 原文：[https://labuladong.online/zh/ai-coding/basics/ai-chatbot/](https://labuladong.online/zh/ai-coding/basics/ai-chatbot/)

# 动手实现一个 AI 聊天机器人

> 一句话总结 和大模型多轮对话，其实就是每次都把完整的聊天记录放进 messages 数组发给它。再附上一份工具列表，模型就能自己判断什么时候该调用工具。

在 [messages 数组和 token](https://labuladong.online/zh/ai-coding/basics/messages-and-tokens/) 中我们用 curl 直接调了大模型 API，你已经看到了和大语言模型交互的本质：每次 API 调用就是发一个 `messages` 数组、收一条回复，所有「记忆」都靠手动维护这个数组。

哪怕是 Claude Code 这种顶级的编程 Agent，底层原理也就这么简单，无非就是用更工程化的方式来组装、维护这个 `messages` 数组罢了。

这篇文章就用 Python 写一个能持续对话的聊天机器人。第一版实现多轮对话和 System Prompt 人设切换，第二版加上工具调用，让 AI 能查天气。

我们还是以调用 DeepSeek 模型为例，确保你已经拿到了 [DeepSeek API Key](https://labuladong.online/zh/ai-coding/basics/api-and-apikey/)，然后装一个 Python SDK：

```
pip install openai
```

这个包做的事情就和前文用 curl 命令做的事情一样，只不过用 Python 封装了一层。

为啥可以用 OpenAI 的包来调 DeepSeek 模型？前文 [API 接口格式](https://labuladong.online/zh/ai-coding/basics/api-and-apikey/) 已经讲过了，DeepSeek 提供了 OpenAI 兼容的响应格式，`openai` 这个包只是帮你解析 JSON 响应而已。

## 第一版：能聊天的机器人

前文用 curl 手动拼 `messages` 数组，每次都要复制粘贴整段对话历史，现在用 Python 把这个过程自动化。

把下面这段代码保存成 `chatbot.py`：

```
import os
from openai import OpenAI

# 从环境变量读取，避免把 API Key 硬编码到代码里
API_KEY = os.environ.get("API_KEY")
BASE_URL = os.environ.get("BASE_URL")
if not API_KEY or not BASE_URL:
    raise RuntimeError("请先设置环境变量 API_KEY 和 BASE_URL")

client = OpenAI(api_key=API_KEY, base_url=BASE_URL)

# 试试修改这段文字，观察 AI 回答风格的变化
SYSTEM_PROMPT = "你是一个海盗船长，所有回答都要用海盗的口吻，多用'嗷呜'、'宝藏'之类的词"

# 对话历史，所有消息都会追加到这个列表里
messages = [{"role": "system", "content": SYSTEM_PROMPT}]

print(f"[人设] {SYSTEM_PROMPT}")
print("输入消息开始聊天，输入 q 退出\n")

while True:
    user_input = input("你: ")
    if user_input.strip() == "q":
        break

    # 把用户消息追加到对话历史
    messages.append({"role": "user", "content": user_input})

    # 把完整的对话历史发给模型
    # 上一篇 curl 里直接传的 thinking:disabled 是 DeepSeek 自家字段，
    # OpenAI SDK 没原生支持，统一通过 extra_body 透传到请求体顶层
    response = client.chat.completions.create(
        model="deepseek-flash",
        messages=messages,
        extra_body={"thinking": {"type": "disabled"}}
    )

    # 取出模型的回答，也追加到对话历史
    reply = response.choices[0].message.content
    messages.append({"role": "assistant", "content": reply})

    print(f"AI: {reply}\n")
```

运行前先把 API Key 和 base url 写到环境变量里，然后执行脚本：

```
export API_KEY="你的 API Key"
export BASE_URL="https://api.deepseek.com"
python chatbot.py
```

这样做有两个好处：API Key 不会被提交到代码仓库，换其他厂商的模型时只需改环境变量，不用改代码。

跑一下，你会看到这样的效果：

```
[人设] 你是一个海盗船长，所有回答都要用海盗的口吻，多用'嗷呜'、'宝藏'之类的词
输入消息开始聊天，输入 q 退出

你: 帮我解释一下什么是递归
AI: 嗷呜！递归就像在大海上寻宝藏，打开一个宝箱发现里面还有个一模一样的小宝箱等着你继续开！
直到遇见那个空箱子不再打开，你才能把之前所有箱子里的宝藏都搬回船上，嗷呜！

你: 我叫小明
AI: 嗷呜！欢迎登船，小明水手！从今天起你就是我船上的一员了！

你: 我叫什么？
AI: 你叫小明呀，我的水手！嗷呜！
```

代码里的 `SYSTEM_PROMPT` 变量就是 [LLM 和 Agent 的核心术语和原理](https://labuladong.online/zh/ai-coding/basics/llm-and-agent/) 讲的系统设定，作为 `messages` 列表的第一条消息放在最前面。

模型生成回答时会通读整个上下文，看到System Prompt 指定的「你是海盗船长」这段设定，就会按照海盗的口吻回答用户的问题。

而多轮对话的「记忆」实现方式也很清楚：每次对话都把用户消息和模型回答追加到 `messages` 列表，下一次调用时把完整的列表发给 API。前文用 curl 做的手动拼接，在这里变成了自动化的列表追加。

你可以在代码里加一行 `print(messages)` 看看这个列表的变化。几轮对话后它大概长这样：

```
[
    {"role": "system", "content": "你是一个海盗船长..."},
    {"role": "user", "content": "帮我解释一下什么是递归"},
    {"role": "assistant", "content": "嗷呜！递归就像寻宝..."},
    {"role": "user", "content": "我叫小明"},
    {"role": "assistant", "content": "嗷呜！欢迎登船，小明水手！"},
    {"role": "user", "content": "我叫什么？"},
    {"role": "assistant", "content": "你叫小明呀！"}
]
```

和前文用 curl 拼的 `messages` 数组一模一样，只不过代码自动帮你维护了。

## 动手实践

下面的交互组件可以直接在浏览器里和模型对话，填入你的 API Key（在「设置」标签页），左侧编辑 System Prompt，右侧可以看到完整的消息流转过程。

[交互演示请在原站打开](https://labuladong.online/zh/ai-coding/basics/ai-chatbot/)

把鼠标移动到每次对话的 `Request` 和 `Response` 按钮上，可以看到每次请求和响应的详细信息，你就可以直观地看到 `messages` 数组不断追加的过程、token 的消耗和缓存命中等情况。

### System Prompt 的效果

试试把 System Prompt 改成不同的内容，观察 AI 回答风格的变化：

```
# 简洁风格
SYSTEM_PROMPT = "你的回答尽量简洁，控制在三句话以内"

# 苏格拉底式教学
SYSTEM_PROMPT = "你是一个苏格拉底式的老师，从不直接给答案，只通过提问引导学生自己思考"

# 严格的代码审查官
SYSTEM_PROMPT = "你是一个严格的代码审查官，对所有代码都要找出潜在问题并给出改进建议"
```

同样问「什么是递归」，简洁风格三句话搞定；苏格拉底式会反问你「你觉得一个函数调用自己会发生什么？」；代码审查官会贴一段递归代码然后开始挑毛病。同一个模型，换一句 System Prompt，行为就完全不一样。

不要小看 System Prompt，它在实际 AI 应用中非常关键。

我们常用的编程 Agent（Claude Code、Cursor 等），它们的 System Prompt 通常有几千甚至上万字，详细规定了模型的行为准则、输出格式、工具使用方式等，System Prompt 的质量直接决定了模型能发挥出多少能力。

### 带思考的模型

你可能听说过 DeepSeek R1、OpenAI o3 这类「推理模型」，它们和普通模型的区别在于：回答之前会先「想一想」。

[LLM 和 Agent 原理](https://labuladong.online/zh/ai-coding/basics/llm-and-agent/) 里讲过，从 2025 下半年开始主流模型逐步统一到「单模型 + 思考强度参数」的形态，DeepSeek 就是这套思路：同一个 `deepseek-flash` 既能直接回答，也能开启思考。

在上面的演示组件里，把 Settings 标签页的 Reasoning 从 `Off` 切到 `High` 或 `Max`，再问一句「你是谁？」，返回的消息会多出一个紫色的 `reasoning_content` 字段。

这就是模型的思考过程，它会先在这里做推理、分析该怎么回答，然后才输出最终的 `content`。

```
{
    "role": "assistant",
    # 模型的内部思考过程，一般不向用户展示
    "reasoning_content": "嗯，用户问我是谁，需要按照设定用海盗口吻回答，突出海盗船长的身份特点...",
    # 向用户展示最终回答
    "content": "嗷呜！老子是七海之上的传奇船长！掌管着'黑珍珠号'！"
}
```

代码里的开关也很简单，组件 UI 上的三档对应 API 的两个字段：`Off` 等价于 `extra_body={"thinking": {"type": "disabled"}}` 显式关掉思考；`High` 和 `Max` 用 `extra_body={"reasoning_effort": "high"}` 或 `"max"` 控制思考强度。

DeepSeek 把开和关做成了两个不同字段，看起来怪，但实际写代码时按需挑一个字段就行。

开启思考的代价是响应更慢、消耗更多 token（思考过程也算钱），所以后面纯对话、翻译、总结这类场景我们都会显式关掉思考，到了需要多步决策的 Agent 场景再打开。

## 第二版：给机器人装上工具

因为 LLM 本质就是概率模型，对于「今天北京天气怎么样」这种需要基于实时数据回答的问题，再强的模型也答不出来，只能基于概率瞎编。

所以现在我们给它装上工具，让它能查天气。

[LLM 和 Agent 的核心原理](https://labuladong.online/zh/ai-coding/basics/llm-and-agent/) 讲过 Tool Use 的原理：**告诉模型有什么工具 → 模型决定是否调用 → 执行工具获取结果 → 把结果喂回上下文**。

现在用代码实现支持调用工具的 chatbot，把下面的代码保存成 `chatbot_v2.py`：

```
import json
import os
from openai import OpenAI

API_KEY = os.environ.get("API_KEY")
BASE_URL = os.environ.get("BASE_URL")
if not API_KEY or not BASE_URL:
    raise RuntimeError("请先设置环境变量 API_KEY 和 BASE_URL")

client = OpenAI(api_key=API_KEY, base_url=BASE_URL)

# 用 JSON 格式描述模型可以使用的工具
tools = [
    {
        "type": "function",
        "function": {
            "name": "get_weather",
            "description": "查询指定城市的当前天气",
            "parameters": {
                "type": "object",
                "properties": {
                    "city": {
                        "type": "string",
                        "description": "城市名称"
                    }
                },
                "required": ["city"]
            }
        }
    }
]

# 工具的真正实现（实际项目中这里会调用天气 API）
def get_weather(city):
    weather_data = {
        "北京": {"temperature": 8, "condition": "多云"},
        "上海": {"temperature": 15, "condition": "晴"},
        "广州": {"temperature": 22, "condition": "阵雨"},
    }
    data = weather_data.get(city, {"temperature": "未知", "condition": "未知"})
    # json.dumps 把字典转成 JSON 字符串，ensure_ascii=False 让中文正常显示
    return json.dumps(data, ensure_ascii=False)

# 工具名到函数的映射
tool_functions = {"get_weather": get_weather}

SYSTEM_PROMPT = "你是一个友好的助手，可以查询天气。请记住用户告诉你的信息。"
messages = [{"role": "system", "content": SYSTEM_PROMPT}]

print(f"[人设] {SYSTEM_PROMPT}")
print("输入消息开始聊天，输入 q 退出\n")

while True:
    user_input = input("你: ")
    if user_input.strip() == "q":
        break

    messages.append({"role": "user", "content": user_input})

    # 把工具列表传给 API，模型会自己判断是否需要调用
    response = client.chat.completions.create(
        model="deepseek-flash",
        messages=messages,
        tools=tools,
        extra_body={"thinking": {"type": "disabled"}}
    )
    assistant_message = response.choices[0].message

    # 如果模型决定调用工具
    if assistant_message.tool_calls:
        messages.append(assistant_message)
        for tool_call in assistant_message.tool_calls:
            # arguments 是 JSON 字符串，需要解析成字典
            args = json.loads(tool_call.function.arguments)
            # **args 把字典解包成关键字参数，等价于 func(city="北京")
            func = tool_functions[tool_call.function.name]
            result = func(**args)
            print(f"  [调用工具] {tool_call.function.name}({args}) => {result}")
            # role 为 "tool" 表示这是工具返回的结果
            # tool_call_id 用来关联这条结果对应哪个工具调用
            messages.append({
                "role": "tool",
                "tool_call_id": tool_call.id,
                "content": result
            })
        # 拿到工具结果后再调一次模型，让它生成自然语言回答
        response = client.chat.completions.create(
            model="deepseek-flash",
            messages=messages,
            extra_body={"thinking": {"type": "disabled"}}
        )
        assistant_message = response.choices[0].message

    messages.append({"role": "assistant", "content": assistant_message.content})
    print(f"AI: {assistant_message.content}\n")
```

运行方式和第一版一样，先设置好环境变量再执行：

```
export API_KEY="你的 API Key"
export BASE_URL="https://api.deepseek.com"
python chatbot_v2.py
```

跑起来试试：

```
[人设] 你是一个友好的助手，可以查询天气。请记住用户告诉你的信息。
输入消息开始聊天，输入 q 退出

你: 我叫小明，我在北京工作
AI: 你好小明，很高兴认识你！如果有任何需要，随时告诉我。

你: 我这里天气怎么样？
  [调用工具] get_weather({'city': '北京'}) => {"temperature": 8, "condition": "多云"}
AI: 小明，北京现在的天气是多云，气温8度。记得适当添衣保暖哦！

你: 那上海呢？
  [调用工具] get_weather({'city': '上海'}) => {"temperature": 15, "condition": "晴"}
AI: 上海现在是晴天，气温15度。

你: 我叫什么来着？
AI: 你叫小明呀！
```

你说「我这里天气怎么样」，并没有直接提城市名。但模型从上下文里推断出「我在北京工作」意味着要查北京的天气，自动组装参数调用了 `get_weather({"city": "北京"})`。

问「我叫什么」时模型没有调用任何工具，直接从上下文里找到答案，因为模型自己能判断什么时候该用工具、什么时候不该用。

### 工具调用的原理

第二版和第一版的差别，其实就是多了三样东西：

- 工具描述（`tools` 参数）
- 工具执行（`tool_functions` 映射）
- 结果回填（`role: "tool"` 消息）

你可能注意到了，代码里 `tools` 是作为单独参数传给 API 的，并没有直接放进 `messages` 列表。但前面不是说「工具描述要塞进上下文」吗？

这两者并不矛盾：API 服务商收到 `tools` 参数后，会在内部把工具描述拼接到模型实际看到的上下文里。只不过这一步对开发者是透明的，你传个 `tools` 参数就行，不用操心如何把工具的定义塞进 `messages` 数组。

当你问天气相关的问题时，`messages` 列表的变化过程是这样的：

```
[
    {"role": "system", "content": "你是一个友好的助手..."},
    {"role": "user", "content": "北京天气怎么样？"},
    # 模型没有直接回答，而是输出了一个工具调用请求
    # 指明需要调用的工具名和参数
    {"role": "assistant", "tool_calls": [{"id": "call_xxx", "type": "function", "function": {"name": "get_weather", "arguments": '{"city":"北京"}'}}]},
    # 我们执行工具后把结果追加到上下文
    {"role": "tool", "tool_call_id": "call_xxx", "content": '{"temperature": 8, "condition": "多云"}'},
    # 模型读到工具结果后，生成最终的自然语言回答
    {"role": "assistant", "content": "北京现在 8°C，多云..."}
]
```

这就对应 [LLM 和 Agent 的核心术语和原理](https://labuladong.online/zh/ai-coding/basics/llm-and-agent/) 所说的：**模型自己没有调用任何 API**，它只是输出了一段结构化数据表达调用意图。

真正执行工具的是我们的代码，执行完后把结果塞回上下文，模型再读一遍上下文生成最终回答。全程都是文本在 `messages` 列表里流转。

同样，你可以在浏览器里直接体验带工具的版本。左侧多了「Tools」标签页，你可以查看和编辑工具定义和实现代码。试着问问天气，观察右侧消息面板里 Tool Call 和 Tool Result 的出现过程：

[交互演示请在原站打开](https://labuladong.online/zh/ai-coding/basics/ai-chatbot/)

### 进阶：动手实践

上面的 `get_weather` 只是一个假工具，返回的是写死的数据。现在来试试真的：给机器人装一个 `get_page_content` 工具，让它能读取网页内容。

在上面的 Playground 里，切到「Tools」标签页，点「添加工具」，填写：

- **函数名**：`get_page_content`
- **描述**：`获取指定 URL 的网页正文内容`
- **参数**：name 填 `url`，type 选 `string`，描述填 `网页 URL`，勾选必填

然后在下方的代码编辑器里，追加这个函数的实现：

```
async function get_page_content(args) {
  const res = await fetch(args.url);
  const html = await res.text();
  // 解析 HTML ，去除非内容部分的无关标签
  // 避免无用信息占满上下文窗口
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('script,style,nav,header,footer,iframe,noscript').forEach(el => el.remove());
  const text = doc.body?.innerText || '';
  return text.slice(0, 5000);
}
```

这段代码用浏览器原生的 `fetch` 请求网页，再用 `DOMParser` 解析 HTML，去掉 script、style 这些没用的标签，只留纯文本。

加好之后，试着问一句：

> 帮我看看 [https://labuladong.online/zh/programming-language/guide/](https://labuladong.online/zh/programming-language/guide/) 这个页面讲了什么内容？

你会看到模型自动调用 `get_page_content`，拿到页面文本后给你一个摘要。这就是一个真实的 Tool Use 场景，模型通过工具获取了它原本不知道的信息。

浏览器出于安全限制，默认不允许网页请求其他网站的内容，所以 `fetch` 只能请求本站页面。如果想读取外部网站，可以把 `fetch(args.url)` 改成 `fetch('https://api.allorigins.win/raw?url=' + encodeURIComponent(args.url))`，通过一个中转服务绕过这个限制。

## 从 chatbot 到 Agent

这个 chatbot 和 [LLM 和 Agent 的核心术语和原理](https://labuladong.online/zh/ai-coding/basics/llm-and-agent/) 讲的 Agent 之间，还差多远？

其实就差一个循环。

我们现在是「用户说一句，模型回一句」。而 Agent 是让模型自主决策：读文件、改代码、跑测试、发现报错、再改、再跑，直到任务完成。

理解了 System Prompt、上下文管理、Tool Use 这三块，你就理解了 Agent 的全部基础。你只需要把用户输入换成自动化的任务指令，再给模型多加几个工具（读文件、写文件、执行 shell 命令等），它就是一个最简版的编程 Agent 了。

当然，目前主流的网页 chatbot 产品（如 Gemini，chatGPT 等）远比我们的 Demo 复杂，比如它们可以连接搜索引擎进行搜索，或连接你的个人资料库获取个性化数据，等等。它们会根据用户提的问题，自助分析、搜索、总结，最终给出个性化的回复。

所以从功能上讲，它们已经算是复杂的 Agent 了，不过我们习惯上还是称它们为 chatbot。
