> 原文：[https://labuladong.online/zh/ai-coding/basics/streaming-response/](https://labuladong.online/zh/ai-coding/basics/streaming-response/)

# 详解 LLM API 的流式响应模式

> 一句话总结 模型本来就是一个 token 一个 token 往外生成的，开启流式响应后，服务端每生成一小段就通过 SSE 推给客户端，用户马上就能看到回复。部署时要注意，CDN、Nginx 这些中间层不能缓冲或压缩响应，否则又会变成一次性返回。

前面实现 [AI chatbot](https://labuladong.online/zh/ai-coding/basics/ai-chatbot/) 和 [编程 Agent](https://labuladong.online/zh/ai-coding/basics/coding-agent/) 的时候，每次调 API 都要等好几秒，然后一下子拿到整段回复。但你用 ChatGPT 或 Claude Code 的时候，文字是一个个冒出来的，就像对面有人在实时打字。

这只是前端做的打字动画效果吗？并不是，底层获取数据就是一个字一个字来的，这种方式叫**流式传输**。

为什么要这样？因为 [LLM 核心原理](https://labuladong.online/zh/ai-coding/basics/llm-and-agent/) 讲过，模型是一个 token 一个 token 往外蹦的，不是想好一整段话再开口。

LLM 生成一段几百字的回复可能需要十几秒，如果等它全部生成完再一口气返回，用户就得对着空白屏幕干等，体验很差。流式传输让模型每生成一个字就立刻发过来，用户几乎瞬间看到第一个字，边看边等，体验好得多。

除了体验，流式传输还能防超时：很多 HTTP 代理和负载均衡器默认几十秒没收到数据就会断开连接，同步模式下模型在思考的这段时间连接上没有任何数据流过，容易被判定为超时，而流式响应模式下数据持续在传输，就不会触发超时。

另外，流式响应下你看到回答方向不对可以随时关掉，不用干等模型说完。

当然，流式传输也有代价：代码复杂度会上升。

比如前端渲染时，模型返回的 markdown 内容是不完整的（代码块还没闭合、加粗还没结束），普通的 markdown 渲染器处理不了这种中间状态，需要专门的增量渲染方案。但总体来说利大于弊，实际项目中和 LLM 的交互基本都用流式传输。

这篇文章就来搞清楚它的原理和用法，动手环节还是会用到 [DeepSeek API Key](https://labuladong.online/zh/ai-coding/basics/api-and-apikey/)，没有的话可以先去创建一个。

## `"stream": true` 的魔法

[messages 和 token](https://labuladong.online/zh/ai-coding/basics/messages-and-tokens/) 里用过的 curl 命令你应该还记得：

```
curl -s https://api.deepseek.com/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer 你的API_KEY" \
  -d '{
    "model": "deepseek-flash",
    "thinking": {"type": "disabled"},
    "messages": [
      {"role": "user", "content": "用一句话介绍你自己"}
    ]
  }'
```

等几秒，返回一个完整的 JSON，模型的回答在 `choices[0].message.content` 里，一次性全部到手，这就是我们一直在用的**同步模式**。

现在在请求体里加一个 `"stream": true`：

```
curl -s https://api.deepseek.com/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer 你的API_KEY" \
  -d '{
    "model": "deepseek-flash",
    "thinking": {"type": "disabled"},
    "stream": true,
    "messages": [
      {"role": "user", "content": "用一句话介绍你自己"}
    ]
  }'
```

这次终端里的效果完全不同，数据一行一行地涌出来（下方展示时省略了不重要的字段）：

```
data: {"id":"33b5f97e...","object":"chat.completion.chunk","choices":[{"index":0,"delta":{"role":"assistant","content":""},"finish_reason":null}]}

data: {"id":"33b5f97e...","object":"chat.completion.chunk","choices":[{"index":0,"delta":{"content":"你好"},"finish_reason":null}]}

data: {"id":"33b5f97e...","object":"chat.completion.chunk","choices":[{"index":0,"delta":{"content":"，"},"finish_reason":null}]}

data: {"id":"33b5f97e...","object":"chat.completion.chunk","choices":[{"index":0,"delta":{"content":"我是"},"finish_reason":null}]}

data: {"id":"33b5f97e...","object":"chat.completion.chunk","choices":[{"index":0,"delta":{"content":"Deep"},"finish_reason":null}]}

data: {"id":"33b5f97e...","object":"chat.completion.chunk","choices":[{"index":0,"delta":{"content":"Se"},"finish_reason":null}]}

data: {"id":"33b5f97e...","object":"chat.completion.chunk","choices":[{"index":0,"delta":{"content":"ek"},"finish_reason":null}]}

... 更多类似的行 ...

data: {"id":"33b5f97e...","object":"chat.completion.chunk","choices":[{"index":0,"delta":{"content":""},"finish_reason":"stop"}],"usage":{"prompt_tokens":8,"completion_tokens":28,"total_tokens":36,...}}

data: [DONE]
```

每一行以 `data:` 开头，后面是一个 JSON 片段，每个片段只携带回答的一小部分。把所有片段里的文字拼起来，就是同步模式下一次性拿到的完整回复。最后的 `data: [DONE]` 表示传输结束。

**流式传输不改变 API 返回的内容，只改变了内容送达的方式**。

## 流式响应的数据格式

同步模式返回一个完整的 `message` 对象：

```
{
  "choices": [{
    "message": {"role": "assistant", "content": "你好，我是DeepSeek，一个由深度求索公司创造的AI助手，致力于用热情和细心为你提供帮助！😊"},
    "finish_reason": "stop"
  }]
}
```

流式模式把这个 `message` 数据对象拆成了一连串 `delta`（增量）。`delta` 和 `message` 结构类似，只是换了个名字表示「这只是一小片，不是完整消息」。

第一个 chunk 带有 `role` 和一个空的 `content`，告诉客户端「接下来是 assistant 在说话」：

```
{"choices": [{"delta": {"role": "assistant", "content": ""}, "finish_reason": null}]}
```

从第二个 chunk 开始，`role` 就不再出现了，`delta` 里只剩 `content`，每个 chunk 携带一小片模型输出：

```
{"choices": [{"delta": {"content": "你好"}, "finish_reason": null}]}
{"choices": [{"delta": {"content": "，"}, "finish_reason": null}]}
{"choices": [{"delta": {"content": "我是"}, "finish_reason": null}]}
```

这些中间的 chunk 才是真正有「流式」意义的部分，模型每生成一个 token，后端就包成一个 chunk 发过来。

最后一个 chunk 的 `content` 变成空字符串，`finish_reason` 从 `null` 变成 `"stop"`，表示模型说完了。这个 chunk 还会附带 `usage` 信息，告诉你这次调用消耗了多少 token：

```
{"choices": [{"delta": {"content": ""}, "finish_reason": "stop"}], "usage": {"prompt_tokens": 8, "completion_tokens": 28, "total_tokens": 36}}
```

再往后是 `data: [DONE]`，整个流结束。

所以整个流的结构是：开头一个 chunk 标记身份（`role`），中间一串 chunk 透传模型的实时输出（`content`），结尾一个 chunk 附上停止原因和用量统计（`finish_reason` + `usage`）。

以上是 DeepSeek API 的实际输出，不同厂商的流式格式会有细微差异（比如最后一个 chunk 里是否默认包含 `usage`），具体以各家 API 文档为准，但整体结构都是类似的。

`delta` 里也不是只有 `content` 一种字段。如果用的是推理模型（如 DeepSeek-R1），`delta` 里会出现 `reasoning_content` 字段来传输思考过程；如果模型决定调用工具，`delta` 里会出现 `tool_calls` 字段。核心机制都一样：**`delta` 里出现什么字段，你就拼什么字段**。

`message` 和 `delta` 的关系很简单：`message` 是完整版，`delta` 是碎片版。把所有 `delta.content` 按顺序拼接，就还原出了 `message.content`。

## SSE：流式传输的实现机制

流式传输并不是 AI 厂商搞的什么特殊功能。HTTP 协议本身就支持把响应数据分块发送，**SSE**（Server-Sent Events）说白了就是基于这个能力的一套约定。

具体来说，服务器在响应头里标记 `Content-Type: text/event-stream`，然后持续往连接里写入 `data:` 开头的事件，用空行分隔。SSE 不是某个厂商的私有协议，任何 HTTP 服务器都能实现，AI 厂商只是发现这套机制正好适合「模型一个 token 一个 token 往外吐」的场景，就拿来用了。

你可能听过 WebSocket，它也能做服务器推送，不过 **WebSocket 是双向通道**，客户端和服务器可以随时互相发消息，而 **SSE 是单向的**，只有服务器往客户端发。

对 AI 对话来说单向就够了：你发一个请求，模型持续吐内容，你只管接收。SSE 部署和调试都更简单，所以主流大模型 API 都选择了 SSE。

要实现 SSE，需要服务端和客户端两端配合才能生效：

服务端这边，要支持以 SSE 格式持续推送数据。服务端看到你在请求体里传 `"stream": true`，就知道要用 SSE 格式返回流式数据。不传这个参数，服务端就等模型生成完再一次性返回完整 JSON。

客户端这边，也要主动开启流式接收。大多数 HTTP 客户端**默认会缓冲完整响应**，虽然数据是一块块到的，客户端会在内部默默攒着，等全部收完了再一次性给你，效果和普通请求没区别。要想「来一块处理一块」，你得告诉客户端别缓冲。

如果只有一端开了流式，不会报错，只是没有流式效果。比如服务端没支持流式传输，客户端收到的就是一整块数据。服务端在流式发送但客户端没开流式接收，客户端会等所有 chunk 到齐再给你。

不过在 AI API 场景下你不用操心这些细节。OpenAI SDK 的 `stream=True` 参数帮你把两端都安排好了：请求体里自动加 `"stream": true` 告诉服务器用流式返回，客户端这边自动逐块接收并解析 SSE 格式。

## 实现流式输出的 chatbot

[实现 AI chatbot](https://labuladong.online/zh/ai-coding/basics/ai-chatbot/) 时写的聊天机器人是同步模式，现在给它加上流式输出。改动不大，保存为 `streaming_chat.py`：

```
import os
from openai import OpenAI

API_KEY = os.environ.get("API_KEY")
BASE_URL = os.environ.get("BASE_URL")
if not API_KEY or not BASE_URL:
    raise RuntimeError("请先设置环境变量 API_KEY 和 BASE_URL")

client = OpenAI(api_key=API_KEY, base_url=BASE_URL)

messages = [{"role": "system", "content": "你是一个有用的助手"}]
print("输入消息开始聊天，输入 q 退出\n")

while True:
    user_input = input("你: ")
    if user_input.strip() == "q":
        break

    messages.append({"role": "user", "content": user_input})

    # 同步模式（之前的写法）：
    # response = client.chat.completions.create(
    #     model="deepseek-flash",
    #     messages=messages,
    #     extra_body={"thinking": {"type": "disabled"}}
    # )
    # reply = response.choices[0].message.content
    # print(f"AI: {reply}\n")
    # messages.append({"role": "assistant", "content": reply})

    # 流式模式：stream=True，返回一个可迭代对象
    stream = client.chat.completions.create(
        model="deepseek-flash",
        messages=messages,
        stream=True,
        extra_body={"thinking": {"type": "disabled"}}
    )

    # 遍历每个 chunk，把 delta.content 实时打印出来
    print("AI: ", end="")
    full_reply = ""
    for chunk in stream:
        content = chunk.choices[0].delta.content
        # 仅拼接 content 的数据
        if content:
            print(content, end="", flush=True)
            full_reply += content
    # 模型说完了，换行
    print("\n")

    # 把完整回复存入 messages，维护对话历史
    messages.append({"role": "assistant", "content": full_reply})
```

通过环境变量注入 API Key 和 base url，然后运行脚本：

```
export API_KEY="你的 API Key"
export BASE_URL="https://api.deepseek.com"
python streaming_chat.py
```

代码和同步版本对比，改动就只有几处：

- `create()` 多了 `stream=True`，返回值不再是一个完整的 response 对象，而是一个可迭代的 chunk 流。
- 用 `for chunk in stream` 按顺序获取每个 chunk，`chunk.choices[0].delta.content` 就是这个片段携带的文字。
- `print(content, end="", flush=True)` 里 `end=""` 让打印后不换行，`flush=True` 让每个字立刻输出到屏幕。不加 `flush` 的话，Python 的 `print` 默认会攒着字符，等到换行符才一起输出，流式的打字机效果就没了。
- 最后，同步模式下 `response.choices[0].message.content` 直接就是完整文本，流式模式下需要自己把 `delta.content` 拼成完整的 `full_reply`，再存入 `messages` 数组。

你可以跑一下这段代码，就能感受到区别：输入问题后，AI 的回答是一个字一个字蹦出来的，而不是干等几秒全部出来。

## Agent 场景下的流式传输

[编程 Agent](https://labuladong.online/zh/ai-coding/basics/coding-agent/) 的场景更复杂一些，因为 Agent 不只输出文字，还要调用工具。在流式模式下，工具调用信息也是分 chunk 到达的。

比如模型决定调用 `read_file("buggy.py")`，流式响应会先发来函数名，然后分多次发来参数的 JSON 片段（以下是示意，不是可运行代码）：

```
chunk 1: function.name = "read_file"
chunk 2: function.arguments = '{"path":'
chunk 3: function.arguments = '"buggy.py"}'
```

你得把这些 `arguments` 碎片拼成完整的 `{"path": "buggy.py"}` 才能执行工具，处理起来比纯文本流式复杂不少。

不过 OpenAI SDK 和各种 Agent 框架已经封装了这些拼接逻辑，你不用手动处理 chunk，框架会在内部把流式的工具调用还原成完整结构。

这也是生产级 Agent 不从零手写所有逻辑的原因之一：流式 chunk 拼接、超时处理、错误恢复这些细节，交给框架更靠谱，我们只需要关注业务逻辑即可。

## 部署 SSE 服务的几个坑

前面讲的都是流式响应的原理和用法，真到项目里用起来，从本地开发到线上部署，还有不少坑。

首先，本地开发服务器通常会对 HTTP 响应做 gzip 压缩。gzip 不是逐字节压缩的，它需要攒够一块数据（缓冲）才开始压缩下发，所以实际效果就和同步模式一样。

比如 Next.js 的 `compress` 选项控制的就是内置的 gzip 中间件，关掉即可：

```
const nextConfig: NextConfig = {
  compress: false,
};
```

其他开发框架的参数可能不一样，但本质都一样：Node.js 层面默认会对响应做 gzip 压缩。本地调试流式接口如果发现同步响应，先检查开发服务器有没有开压缩，关掉压缩就好了。

本地跑通了，部署到线上可能又不行了。我在开发 [本站的 AI 助教](https://labuladong.online/zh/algo/intro/ai-assistant/) 就遇到过问题：前后端代码都支持了流式响应，部署之后还是一次性收到所有回复。

**原因就是中间层的服务缓冲（Buffering）了流式数据**，导致流式数据变成了同步响应一次性到达。

一个 HTTP 请求到达服务器通常要经过这样一条链路：

![原文示意图](../原文/资源/283deef941b301748d79.svg)

这是大多数 Web 应用的标准部署结构，中间任何一层只要做了数据缓冲，流式响应就可能变成同步响应。

因为这一层会一直等着，等到所有数据都到齐了才发给用户，用户那边的体验就不是流式，而是和同步模式一样的效果。

遇到「流式不生效」时，要确认两件事：数据到底是不是按节奏到达的，以及数据是在经过哪一层之后被缓冲的。

可以用借助 `curl` 命令给每一行响应打上时间戳：

```
curl -sN 'https://<your-domain>/api/stream' \
  -H 'Content-Type: application/json' \
  -d '{"message":"你好！"}' \
  | while IFS= read -r line; do
      printf '[%s] %s\n' "$(date +%s.%N)" "$line"
    done
```

`-N` 是关键参数，告诉 curl 别缓冲响应，后面的 while 循环给每一行加上纳秒级时间戳。

预期的流式响应节奏应该是这样：**首字节在 1-2 秒内返回，之后每隔几十到几百毫秒到达一个事件（数据片），持续好几秒**。

如果你看到的是前十几秒一片静默，然后所有数据片在几百毫秒内集中到达，每个数据片之间间隔只有几毫秒，那基本可以肯定中途被哪一层缓冲了。

道理很简单，大模型按 token 生成，每秒几十个 token 是正常速度，两个数据片之间真实间隔不可能短到几毫秒。

确认有缓冲之后，要定位是哪一层在缓冲。`curl` 的 `--resolve` 参数可以绕过 CDN 直连源站：

```
curl -sN --resolve '<your-domain>:443:<source-ip>' \
  'https://<your-domain>/api/stream' \
  -d '{"message":"..."}' \
  | while IFS= read -r line; do
      printf '[%s] %s\n' "$(date +%s.%N)" "$line"
    done
```

`--resolve` 会强制 curl 跳过 CDN，把域名解析到你指定的服务器 IP 地址，对比两次测试的时间戳：

- 如果绕过 CDN 后流式正常了，问题在 CDN
- 如果绕过 CDN 后症状一模一样，问题在源站（反向代理或后端服务）

我们项目上次就是靠这招定位的：经 CDN 测试的 TTFB（Time To First Byte，首字节到达时间）是 16 秒，绕过 CDN 直连源站 TTFB 17.7 秒，两者几乎一致，这就说明都有缓冲。

响应头也能提供线索，`curl` 命令的 `-i` 参数可以打印出响应头：

```
curl -sN -i 'https://<your-domain>/api/stream' -d '...' | head -20
```

重点看两个响应头：

- 有没有 `Content-Encoding: gzip`，有的话说明被某层压缩了
- 有没有 `Transfer-Encoding: chunked`，没有的话说明根本没走分块传输

以下是几个容易出问题的环节，可以逐一排查。

### 后端添加响应头

大多数 Web 框架（Spring 的 SseEmitter、FastAPI 的 StreamingResponse、Express 等）会自动给 SSE 响应设好 `Content-Type: text/event-stream`，框架本身不会缓冲数据，但框架不会主动告诉下游「这是流式响应，别缓冲」。

下游是谁？可能是 Nginx、阿里云 CDN、Cloudflare 等等，它们默认行为就是缓冲，你得通过响应头告诉它们怎么处理。

有两个关键响应头，建议后端主动设置：

```
X-Accel-Buffering: no
Cache-Control: no-cache, no-transform
```

`X-Accel-Buffering: no` 是 Nginx 识别的一个约定。Nginx 作为反向代理把响应转发给下游之前，会先读一下响应头，看到 `X-Accel-Buffering: no` 就跳过缓冲，直接把每一块数据原样转发。

部分 CDN（尤其是基于 Nginx 的）也会透传或尊重这个头，但行为并不稳定，不能完全指望它。

`Cache-Control: no-transform` 是 HTTP 标准约定，禁止任何中间节点改动响应内容，常用来提示 CDN 不要对响应做 gzip 压缩。`no-cache` 则告诉 CDN 不要缓存这个响应。

这两个头加上去没什么副作用，作为信号能减少一部分下游的异常行为。但真要保险，还是得到 CDN 控制台里显式关掉压缩和缓存。

### CDN 的压缩和缓冲配置

CDN 是比较容易出问题的一环，因为它的配置往往藏在控制台里，代码里看不出来。

**第一个要关的是压缩**。gzip 或 brotli 压缩是按块做的，CDN 通常会等响应体攒够一定大小才开始压缩下发。

压缩功能主要是针对前端静态资源（比如 js、css、字体文件等），API 的流式响应一旦被压缩，效果就退化成同步模式了。

如果你在 curl 命令如果响应头里看到 `Content-Encoding: gzip`，说明 CDN 压缩了。到控制台针对 API 路径（比如 `/api/*`）关掉压缩即可。

**第二个要关的是缓存**。API 的 response 属于动态响应，本来不应该被缓存，但如果配置不当的话，也可能被错误缓存，需要排查，确保 CDN 控制台针对 API 路径设置为「不缓存」。

### Nginx 的缓冲配置

如果绕过 CDN 直连源站测试，也发现流式响应不生效，问题可能出在源站 Nginx 配置。

Nginx 的反向代理配置一般长这样：

```
location /api/ {
    proxy_pass http://localhost:8090;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
}
```

表面看没毛病，但 Nginx 默认 `proxy_buffering on`，会把上游响应往内部缓冲区里攒。Nginx 默认的 buffer 总共有几十 KB，流式响应的每个 chunk 只有几十字节，这就会导致流式响应在这里被缓冲，变成同步响应的效果。

修复只需要加几行：

```
location /api/ {
    proxy_pass http://localhost:8090;
    proxy_http_version 1.1;
    proxy_set_header Host $host;

    # SSE 关键配置
    proxy_buffering off;         # 核心：关闭响应缓冲
    proxy_cache off;             # 保险：关闭缓存
    proxy_read_timeout 300s;     # 默认只有 60s
    proxy_send_timeout 300s;
}
```

`proxy_buffering off` 是最关键的，其他几行都是保险。`proxy_read_timeout 300s` 是因为大模型生成长回答可能持续十几秒到几分钟，默认 60 秒超时会断开 SSE 连接。

改完配置后重启 Nginx 服务 `sudo nginx -s reload`，再次测试流式响应，应该就能看到效果了。

### 前端动态渲染 markdown

AI 返回的内容是 markdown，流式模式下你拿到的是不完整的 markdown，直接丢给 `ReactMarkdown` 这类常规的 markdown 渲染库会出各种问题。

最典型的问题就是代码块没闭合，比如 AI 正在输出：

```
这里有一段代码：
```python
def hello():
    print("hel
```

此时还没收到代码块结尾的 `````，markdown 解析器可能报错。

解决这个问题其实很简单，**渲染前做一下预处理就行，如果 ````` 数量是奇数就临时补一个闭合**：

```
function closeOpenCodeFences(content: string): string {
  const fences = content.match(/^```/gm);
  if (fences && fences.length % 2 !== 0) {
    // ``` 的数量是奇数，临时在最后补一个闭合标记
    return content + '\n```';
  }
  return content;
}
```

这个处理只在流式期间做，等 AI 说完了，完整的 markdown 自然会正确渲染。

不处理好这些细节，用户会经常遇到「代码块突然变色」「整段排版错乱」之类的 bug。
