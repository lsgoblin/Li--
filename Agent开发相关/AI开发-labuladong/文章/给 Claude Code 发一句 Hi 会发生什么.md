> 原文：[https://labuladong.online/zh/ai-coding/claude-code/hi-request/](https://labuladong.online/zh/ai-coding/claude-code/hi-request/)

# 给 Claude Code 发一句 Hi 会发生什么

> 一句话总结 你只发了一句 hi，Claude Code 的请求里却打包了 system prompt、工具定义、CLAUDE.md 等大量内容。这些内容基本不变，会写进 Prompt Cache，后续的请求就便宜多了。

上一篇我们搭好了 [Claude Code 抓包工具](https://labuladong.online/zh/ai-coding/claude-code/http-analyzer/)。现在拿这套工具做一次最朴素的实验：在终端里敲一个 `hi`，回车，看看流量长什么样。

抓出来的结果让人意外。我只输入了 2 个字节，模型回了一句「你好！有什么我可以帮你的吗？」，14 个字符，然而抓到的请求体是 **108753 字节**，差不多 108 KB。

中间这 108KB 全是 Claude Code 替我打包送过去的「上下文 + 工具 + 规则 + 身份」。这一篇我们就把这个 JSON 一段一段拆开，看它到底装了些什么。

## 请求总览

抓到的就这一个请求：`POST https://api.anthropic.com/v1/messages?beta=true`。下面分两块看，先看 headers 里有什么，再看请求体里装了什么。

## Headers 里的参数

简单介绍一下请求头里的字段，首先是 `Authorization`，这是请求服务器必须的认证 token：

```
Authorization: Bearer sk-ant-oat01-uAIGxEjo5kmrlMrNwn...
```

第二组是遥测信息：

```
User-Agent: claude-cli/2.1.128 (external, cli)
X-Claude-Code-Session-Id: 9b2d144e-ead0-4568-a8ad-8ba465278f31
X-Stainless-Lang: js
X-Stainless-Runtime: node
X-Stainless-Runtime-Version: v24.3.0
X-Stainless-OS: MacOS
X-Stainless-Arch: arm64
X-Stainless-Package-Version: 0.81.0
```

`X-Stainless-*` 系列是 Anthropic 官方 SDK 自动加的 header，包含了操作系统、包版本等信息。`X-Claude-Code-Session-Id` 是这次对话的会话 ID，和 body 里 `metadata.user_id` 字段中的 `session_id` 是同一个值。

第三组是 `anthropic-beta` header，塞了 11 个 feature flag，用逗号分隔：

```
claude-code-20250219, oauth-2025-04-20, context-1m-2025-08-07,
interleaved-thinking-2025-05-14, context-management-2025-06-27,
prompt-caching-scope-2026-01-05, advisor-tool-2026-03-01,
advanced-tool-use-2025-11-20, effort-2025-11-24,
afk-mode-2026-01-31, cache-diagnosis-2026-04-07
```

每个 flag 都对应 Anthropic API 的一项较新能力（长上下文、交错思考、Auto Mode 等），具体每个 flag 的用途后续会专门分析。

## 请求体

请求体长这样：

```
{
  // 模型相关的参数信息
  // 例如模型 ID、思考强度、token 限制等等
  "model": "claude-opus-4-7",
  "max_tokens": 128000,
  "stream": true,
  "thinking": { "type": "adaptive", "display": "summarized" },
  "output_config": { "effort": "xhigh" },
  "context_management": {
    "edits": [ { "type": "clear_thinking_20251015", "keep": "all" } ]
  },

  // 账号相关信息，比如设备 ID、账号 ID、会话 ID 等
  "metadata": {
    "user_id": "{\"device_id\":\"...\",\"account_uuid\":\"...\",\"session_id\":\"...\"}"
  },

  // 接下来的信息很关键，是真正发送给 LLM 模型的数据
  // ↓ 4 段 system prompt
  "system": [
    {
      "type": "text",
      "text": "x-anthropic-billing-header: cc_version=2.1.128.9fd; cc_entrypoint=cli; cch=ec925;"
      // 81 字符，客户端版本等信息，用于 Anthropic 服务端的校验
    },
    {
      "type": "text",
      "text": "You are Claude Code, Anthropic's official CLI for Claude."
      // 57 字符，身份声明
    },
    {
      "type": "text",
      "text": "\nYou are an interactive agent that helps users with software engineering tasks. ... IMPORTANT: Assist with authorized security testing ...",
      "cache_control": { "type": "ephemeral", "ttl": "1h", "scope": "global" }
      // 9925 字符，主要的 system prompt，包含对话语气、工作守则、行为约束等
    },
    {
      "type": "text",
      "text": "# Text output (does not apply to tool calls)\nAssume users can't see most tool calls or thinking ...",
      "cache_control": { "type": "ephemeral", "ttl": "1h" }
      // 16912 字符，更细粒度的行为指南，包括工具调用、代码风格等
    }
  ],

  // ↓ 9 个常驻工具，其他工具使用 ToolSearch 懒加载
  "tools": [
    { "name": "Agent",                "description": "...", "input_schema": { ... } },
    { "name": "Bash",                 "description": "...", "input_schema": { ... } },
    { "name": "Edit",                 "description": "...", "input_schema": { ... } },
    { "name": "Read",                 "description": "...", "input_schema": { ... } },
    { "name": "ScheduleWakeup",       "description": "...", "input_schema": { ... } },
    { "name": "ShareOnboardingGuide", "description": "...", "input_schema": { ... } },
    { "name": "Skill",                "description": "...", "input_schema": { ... } },
    { "name": "Write",                "description": "...", "input_schema": { ... } },
    // ToolSearch 用来按需加载其他的工具
    { "name": "ToolSearch",           "description": "...", "input_schema": { ... } }
  ],

  // ↓ user prompt，但拆成 5 段
  "messages": [{
    "role": "user",
    "content": [
      {
        "type": "text",
        "text": "<system-reminder>\nThe following deferred tools are now available via ToolSearch ..."
        // 3176 字符，deferred tools 列表，这些 tools 只有一个名字，详细信息需要通过 ToolSearch 加载
      },
      {
        "type": "text",
        "text": "<system-reminder>\n# MCP Server Instructions\n\nThe following MCP servers have provided instructions ..."
        // 822 字符，MCP server 的使用说明
      },
      {
        "type": "text",
        "text": "<system-reminder>\nThe following skills are available for use with the Skill tool:\n\n- update-config: ..."
        // 31771 字符，可用 skills 的清单
      },
      {
        "type": "text",
        "text": "<system-reminder>\nAs you answer the user's questions, you can use the following context:\n# claudeMd ..."
        // 1395 字符，CLAUDE.md
      },
      {
        "type": "text",
        "text": "hi",
        "cache_control": { "type": "ephemeral", "ttl": "1h" }
        // 2 字符，真正的用户输入
      }
    ]
  }]
}
```

用户输入只有最后那 2 个字符，前面所有内容都是 Claude Code 自动加进去的，我们一段一段来研究。

## 四段 system prompt

`system` 字段不是一段大字符串，而是 4 段独立的 text 块，按顺序看每段是什么。

### 第 1 段：版本指纹

```
x-anthropic-billing-header: cc_version=2.1.128.9fd; cc_entrypoint=cli; cch=ec925;
```

Claude Code 把客户端版本（`2.1.128`）、入口类型（`cli`）和一段消息指纹（`cch=ec925`）塞进 system 第一段，服务端用这段 token 校验请求来自真实的 Claude Code 客户端，不是第三方仿造。这部分和今天的主题关系不大，暂不展开。

### 第 2 段：身份声明

```
You are Claude Code, Anthropic's official CLI for Claude.
```

这部分很简单，就是申明自己的身份。

正是因为有了这一段 System Prompt，无论你给 Claude Code 接入什么模型，他都会回答自己是 Claude Code，是 Anthropic 官方的 CLI 工具。

### 第 3 段：工作守则概要

这是 Claude Code 的「主人格」。结构上按 Markdown 标题分节，开头是这样：

```
You are an interactive agent that helps users with software engineering tasks. Use
the instructions below and the tools available to you to assist the user.

IMPORTANT: Assist with authorized security testing, defensive security, CTF
challenges, and educational contexts. Refuse requests for destructive techniques,
DoS attacks, mass targeting, supply chain compromise, or detection evasion for
malicious purposes. ...
IMPORTANT: You must NEVER generate or guess URLs for the user unless you are
confident that the URLs are for helping the user with programming. ...

# System
 - All text you output outside of tool use is displayed to the user. ...
 - Tools are executed in a user-selected permission mode. When you attempt to
   call a tool that is not automatically allowed by the user's permission mode
   or permission settings, the user will be prompted ...
 - Tool results and user messages may include <system-reminder> or other tags. ...
 - Users may configure 'hooks', shell commands that execute in response to events
   like tool calls, ...

# Doing tasks
 - The user will primarily request you to perform software engineering tasks. ...
 - For exploratory questions ("what could we do about X?", ...), respond in 2-3
   sentences with a recommendation and the main tradeoff. Present it as something
   the user can redirect, not a decided plan. Don't implement until the user agrees.
 - Prefer editing existing files to creating new ones.
 - Don't add features, refactor, or introduce abstractions beyond what the task
   requires. A bug fix doesn't need surrounding cleanup; ...
 - Default to writing no comments. Only add one when the WHY is non-obvious: ...
 - For UI or frontend changes, start the dev server and use the feature in a
   browser before reporting the task as complete. ...

# Executing actions with care
 ...

# Using your tools
 ...

# Tone and style
 ...
```

可以感受到这段不是泛泛的人设描述，而是一份很具体的工作守则：开头先用 `IMPORTANT:` 明确安全规则（拒绝具有破坏性的工作、禁止捏造 URL），然后按 `# Doing tasks` / `# Executing actions with care` / `# Using your tools` / `# Tone and style` 等小节分类列条。

每条都是一句明确的指令，比如「优先编辑现有文件」「修 bug 不要顺手清理周边」「默认不写代码注释」「改 UI 必须打开浏览器自己点一下」等。

很多在 Anthropic 自家出的 [Effective context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) 里讨论过的工程偏好，在这里都能找到出处。下一篇文章我们会专门拆这一万字写了什么、为什么这么写。

### 第 4 段：详细行为指南

第 4 段比第 3 段还长，讲的是更细粒度的「输出风格 + 工具调用纪律 + 会话级行为」。开头是这样：

```
# Text output (does not apply to tool calls)
Assume users can't see most tool calls or thinking — only your text output. Before
your first tool call, state in one sentence what you're about to do. While working,
give short updates at key moments: when you find something, when you change
direction, or when you hit a blocker. Brief is good — silent is not. ...

Don't narrate your internal deliberation. User-facing text should be relevant
communication to the user, not a running commentary on your thought process. ...

End-of-turn summary: one or two sentences. What changed and what's next. Nothing else.

In code: default to writing no comments. Never write multi-paragraph docstrings or
multi-line comment blocks — one short line max. ...

# Session-specific guidance
 - If you need the user to run a shell command themselves (e.g., an interactive
   login like `gcloud auth login`), suggest they type `! <command>` in the prompt ...
 - Use the Agent tool with specialized agents when the task at hand matches the
   agent's description. ...
 - For broad codebase exploration or research that'll take more than 3 queries,
   spawn Agent with subagent_type=Explore. ...
 - When the user types `/<skill-name>`, invoke it via Skill. Only use skills
   listed in the user-invocable skills section — don't guess.

# auto memory
You have a persistent, file-based memory system at `/Users/labuladong/.claude/
projects/.../memory/`. ...
You should build up this memory system over time so that future conversations
can have a complete picture of who the user is, how they'd like to collaborate
with you, what behaviors to avoid or repeat ...
```

读起来已经像一份「员工手册」了，它把 Claude Code 在终端里的每个交互细节都规定下来：

开始干活前先一句话说要做什么、写代码默认不加注释、回合结束的总结只能 1-2 句、用户敲 `/xxx` 就走 Skill 工具不要瞎猜等。

最后那段 `# auto memory` 还讲了「你有一个持久化文件系统的记忆库，要把用户的偏好存进去」，把跨会话记忆这种本来在客户端做的事情，也用 prompt 的方式塞给模型自己管理，具体的记忆管理会在 [Claude Code Auto Memory](https://labuladong.online/zh/ai-coding/claude-code/auto-memory/) 里详细介绍。

## tools 数组：9 个常驻 + 懒加载

这次请求里 `tools` 数组只有 9 个工具：

```
Agent, Bash, Edit, Read, ScheduleWakeup, ShareOnboardingGuide,
Skill, ToolSearch, Write
```

但你用过 Claude Code 就知道，它能调的工具远不止 9 个。WebSearch、WebFetch、TaskCreate、各种 MCP 工具，都没出现在这个列表里。它们去哪了？

答案在那个 `ToolSearch` 上：它是个「元工具」，专门用来按需拉取其他工具的 schema。

其他的工具不直接出现在 `tools` 数组里，而是以一份「目录」的形式塞在 `messages` 数组里，名字叫 **deferred tools**（延迟加载的工具），后面会介绍。

为什么要这么绕？[实现编程 Agent](https://labuladong.online/zh/ai-coding/basics/coding-agent/) 里我们见过，每个工具的名称、参数定义（schema）都得发给模型才能用。工具一多，所有 schema 一次性塞进去会很快撑爆上下文，导致响应变慢、token 消耗增加。

所以 Claude Code 把绝大多数工具改成只发名字，模型真要用了再让 `ToolSearch` 把对应 schema 拉过来。

## `messages` 数组详情

接下来看发给模型的用户消息，`messages` 数组里只有 1 条 user 消息：

```
"messages": [{ "role": "user", "content": [ ... ] }]
```

但这条消息的 `content` 不是一个字符串，而是 5 段 text 块。最后一段才是用户敲进去的 `hi`，前面 4 段都用 `<system-reminder>` 标签包着。

这个 `<system-reminder>` 是 Claude Code 在拼请求时**自己塞进 user content 里的特殊标签**，用户在终端里压根看不到。

Claude Code 用它给模型注入这个 session 此刻的环境信息，比如当前能用哪些工具、装了哪些 skill、CLAUDE.md 里写了什么偏好等等，每次请求都会重新拼装一份。

那模型怎么知道这种夹在 user content 里的内容是系统加的，不是用户敲进来的？答案就在前面那段 system prompt 里，原话是这么写的：

```
Tool results and user messages may include `<system-reminder>` or other tags. Tags contain information from the system. They bear no direct relation to the specific tool results or user messages in which they appear.
```

它告诉 Claude Code，user 消息或工具结果里可能夹带 `<system-reminder>` 之类的标签，这是系统自动加进去的，跟当前这条消息本身可能没啥直接关系。

不要把 `<system-reminder>` 和前面那个 `system` 数组搞混，两者在请求体里的位置就不一样。

`system` 数组装的是 System Prompt，写的是 Claude Code 这个产品自身的主人格和工作守则，所有用户、所有会话都一样，模型会比较重视。

`<system-reminder>` 则是自动塞在 `messages` 里和 user 消息混在一起发出去，主要是为了注入当前会话的环境信息，给模型参考。

根据我们的抓包结果，主要有这么几段内容：

<table><thead><tr><th style="text-align: center;">序号</th><th style="text-align: center;">体量</th><th style="text-align: center;">内容</th></tr></thead><tbody><tr><td style="text-align: center;">1</td><td style="text-align: center;">3176 字符</td><td style="text-align: center;"><code>&lt;system-reminder&gt;</code> 包裹的 deferred tools 名称列表</td></tr><tr><td style="text-align: center;">2</td><td style="text-align: center;">822 字符</td><td style="text-align: center;"><code>&lt;system-reminder&gt;</code> 包裹的 MCP server 使用说明</td></tr><tr><td style="text-align: center;">3</td><td style="text-align: center;">31771 字符</td><td style="text-align: center;"><code>&lt;system-reminder&gt;</code> 包裹的可用 skills 全清单</td></tr><tr><td style="text-align: center;">4</td><td style="text-align: center;">1395 字符</td><td style="text-align: center;"><code>&lt;system-reminder&gt;</code> 包裹的 CLAUDE.md 内容</td></tr><tr><td style="text-align: center;">5</td><td style="text-align: center;"><strong>2 字符</strong></td><td style="text-align: center;">真正的用户输入：<code>hi</code></td></tr></tbody></table>

我们来逐一查看其内容。

### deferred tools 名单

deferred tools 这部分的原文如下：

```
<system-reminder>
The following deferred tools are now available via ToolSearch. Their
schemas are NOT loaded — calling them directly will fail with
InputValidationError. Use ToolSearch with query "select:<name>[,<name>...]"
to load tool schemas before calling them:

AskUserQuestion
CronCreate
EnterPlanMode
LSP
Monitor
NotebookEdit
TaskCreate
TaskList
WebFetch
WebSearch
mcp__apple-docs__browse_wwdc_topics
mcp__chrome-devtools__click
mcp__data-plane__check-bookie-state
mcp__plugin_context7_context7__query-docs
mcp__plugin_vercel_vercel__authenticate
... （后面还有几十个，省略）
</system-reminder>
```

这段内容告诉 Claude Code 如何使用这些工具，翻译成人话：

**这些工具你都能用，但参数定义（schema）这次请求里没带过来，不能直接调。要先调 `ToolSearch` 把 schema 拉过来，再正常调**。

这次请求里有 80 多个 deferred tools，分两类：

- **Claude Code 内置工具**（约 25 个）：`WebSearch` / `WebFetch` / `TaskCreate` / `EnterPlanMode` 等
- **MCP 工具**（带 `mcp__` 前缀，约 60 个）：`mcp__chrome-devtools__*` 等。

MCP 是一套标准工具协议，如果你不了解的话可以读一下 [动手开发 MCP 工具](https://labuladong.online/zh/ai-coding/basics/mcp-tool/)，那篇讲过怎么把外部能力包装成 MCP server 接入任意 AI Agent 使用。

模型想调任何一个（比如 `WebSearch`），分两轮交互：

<svg aria-roledescription="sequence" id="mermaid-1-1791006434290" role="graphics-document document" style="max-width: 755.5px;" viewbox="-105 -10 755.5 521" width="100%" xmlns="http://www.w3.org/2000/svg"><g><rect class="actor actor-bottom" fill="#eaeaea" height="65" name="API" rx="3" ry="3" stroke="#666" width="191" x="409.5" y="435"></rect><text alignment-baseline="central" class="actor actor-box" dominant-baseline="central" style="text-anchor: middle; font-size: 16px; font-weight: 400; font-family: ui-sans-serif, system-ui, sans-serif;" x="505" y="467.5"><tspan dy="0" x="505">Anthropic API（模型）</tspan></text></g><g><rect class="actor actor-bottom" fill="#eaeaea" height="65" name="CC" rx="3" ry="3" stroke="#666" width="150" x="0" y="435"></rect><text alignment-baseline="central" class="actor actor-box" dominant-baseline="central" style="text-anchor: middle; font-size: 16px; font-weight: 400; font-family: ui-sans-serif, system-ui, sans-serif;" x="75" y="467.5"><tspan dy="0" x="75">Claude Code</tspan></text></g><g><line class="actor-line 200" id="actor1" name="API" stroke="#999" stroke-width="0.5px" x1="505" x2="505" y1="65" y2="435"></line><g id="root-1"><rect class="actor actor-top" fill="#eaeaea" height="65" name="API" rx="3" ry="3" stroke="#666" width="191" x="409.5" y="0"></rect><text alignment-baseline="central" class="actor actor-box" dominant-baseline="central" style="text-anchor: middle; font-size: 16px; font-weight: 400; font-family: ui-sans-serif, system-ui, sans-serif;" x="505" y="32.5"><tspan dy="0" x="505">Anthropic API（模型）</tspan></text></g></g><g><line class="actor-line 200" id="actor0" name="CC" stroke="#999" stroke-width="0.5px" x1="75" x2="75" y1="65" y2="435"></line><g id="root-0"><rect class="actor actor-top" fill="#eaeaea" height="65" name="CC" rx="3" ry="3" stroke="#666" width="150" x="0" y="0"></rect><text alignment-baseline="central" class="actor actor-box" dominant-baseline="central" style="text-anchor: middle; font-size: 16px; font-weight: 400; font-family: ui-sans-serif, system-ui, sans-serif;" x="75" y="32.5"><tspan dy="0" x="75">Claude Code</tspan></text></g></g><g></g><defs><symbol height="24" id="computer" width="24"><path d="M2 2v13h20v-13h-20zm18 11h-16v-9h16v9zm-10.228 6l.466-1h3.524l.467 1h-4.457zm14.228 3h-24l2-6h2.104l-1.33 4h18.45l-1.297-4h2.073l2 6zm-5-10h-14v-7h14v7z" transform="scale(.5)"></path></symbol></defs><defs><symbol clip-rule="evenodd" fill-rule="evenodd" id="database"><path d="M12.258.001l.256.004.255.005.253.008.251.01.249.012.247.015.246.016.242.019.241.02.239.023.236.024.233.027.231.028.229.031.225.032.223.034.22.036.217.038.214.04.211.041.208.043.205.045.201.046.198.048.194.05.191.051.187.053.183.054.18.056.175.057.172.059.168.06.163.061.16.063.155.064.15.066.074.033.073.033.071.034.07.034.069.035.068.035.067.035.066.035.064.036.064.036.062.036.06.036.06.037.058.037.058.037.055.038.055.038.053.038.052.038.051.039.05.039.048.039.047.039.045.04.044.04.043.04.041.04.04.041.039.041.037.041.036.041.034.041.033.042.032.042.03.042.029.042.027.042.026.043.024.043.023.043.021.043.02.043.018.044.017.043.015.044.013.044.012.044.011.045.009.044.007.045.006.045.004.045.002.045.001.045v17l-.001.045-.002.045-.004.045-.006.045-.007.045-.009.044-.011.045-.012.044-.013.044-.015.044-.017.043-.018.044-.02.043-.021.043-.023.043-.024.043-.026.043-.027.042-.029.042-.03.042-.032.042-.033.042-.034.041-.036.041-.037.041-.039.041-.04.041-.041.04-.043.04-.044.04-.045.04-.047.039-.048.039-.05.039-.051.039-.052.038-.053.038-.055.038-.055.038-.058.037-.058.037-.06.037-.06.036-.062.036-.064.036-.064.036-.066.035-.067.035-.068.035-.069.035-.07.034-.071.034-.073.033-.074.033-.15.066-.155.064-.16.063-.163.061-.168.06-.172.059-.175.057-.18.056-.183.054-.187.053-.191.051-.194.05-.198.048-.201.046-.205.045-.208.043-.211.041-.214.04-.217.038-.22.036-.223.034-.225.032-.229.031-.231.028-.233.027-.236.024-.239.023-.241.02-.242.019-.246.016-.247.015-.249.012-.251.01-.253.008-.255.005-.256.004-.258.001-.258-.001-.256-.004-.255-.005-.253-.008-.251-.01-.249-.012-.247-.015-.245-.016-.243-.019-.241-.02-.238-.023-.236-.024-.234-.027-.231-.028-.228-.031-.226-.032-.223-.034-.22-.036-.217-.038-.214-.04-.211-.041-.208-.043-.204-.045-.201-.046-.198-.048-.195-.05-.19-.051-.187-.053-.184-.054-.179-.056-.176-.057-.172-.059-.167-.06-.164-.061-.159-.063-.155-.064-.151-.066-.074-.033-.072-.033-.072-.034-.07-.034-.069-.035-.068-.035-.067-.035-.066-.035-.064-.036-.063-.036-.062-.036-.061-.036-.06-.037-.058-.037-.057-.037-.056-.038-.055-.038-.053-.038-.052-.038-.051-.039-.049-.039-.049-.039-.046-.039-.046-.04-.044-.04-.043-.04-.041-.04-.04-.041-.039-.041-.037-.041-.036-.041-.034-.041-.033-.042-.032-.042-.03-.042-.029-.042-.027-.042-.026-.043-.024-.043-.023-.043-.021-.043-.02-.043-.018-.044-.017-.043-.015-.044-.013-.044-.012-.044-.011-.045-.009-.044-.007-.045-.006-.045-.004-.045-.002-.045-.001-.045v-17l.001-.045.002-.045.004-.045.006-.045.007-.045.009-.044.011-.045.012-.044.013-.044.015-.044.017-.043.018-.044.02-.043.021-.043.023-.043.024-.043.026-.043.027-.042.029-.042.03-.042.032-.042.033-.042.034-.041.036-.041.037-.041.039-.041.04-.041.041-.04.043-.04.044-.04.046-.04.046-.039.049-.039.049-.039.051-.039.052-.038.053-.038.055-.038.056-.038.057-.037.058-.037.06-.037.061-.036.062-.036.063-.036.064-.036.066-.035.067-.035.068-.035.069-.035.07-.034.072-.034.072-.033.074-.033.151-.066.155-.064.159-.063.164-.061.167-.06.172-.059.176-.057.179-.056.184-.054.187-.053.19-.051.195-.05.198-.048.201-.046.204-.045.208-.043.211-.041.214-.04.217-.038.22-.036.223-.034.226-.032.228-.031.231-.028.234-.027.236-.024.238-.023.241-.02.243-.019.245-.016.247-.015.249-.012.251-.01.253-.008.255-.005.256-.004.258-.001.258.001zm-9.258 20.499v.01l.001.021.003.021.004.022.005.021.006.022.007.022.009.023.01.022.011.023.012.023.013.023.015.023.016.024.017.023.018.024.019.024.021.024.022.025.023.024.024.025.052.049.056.05.061.051.066.051.07.051.075.051.079.052.084.052.088.052.092.052.097.052.102.051.105.052.11.052.114.051.119.051.123.051.127.05.131.05.135.05.139.048.144.049.147.047.152.047.155.047.16.045.163.045.167.043.171.043.176.041.178.041.183.039.187.039.19.037.194.035.197.035.202.033.204.031.209.03.212.029.216.027.219.025.222.024.226.021.23.02.233.018.236.016.24.015.243.012.246.01.249.008.253.005.256.004.259.001.26-.001.257-.004.254-.005.25-.008.247-.011.244-.012.241-.014.237-.016.233-.018.231-.021.226-.021.224-.024.22-.026.216-.027.212-.028.21-.031.205-.031.202-.034.198-.034.194-.036.191-.037.187-.039.183-.04.179-.04.175-.042.172-.043.168-.044.163-.045.16-.046.155-.046.152-.047.148-.048.143-.049.139-.049.136-.05.131-.05.126-.05.123-.051.118-.052.114-.051.11-.052.106-.052.101-.052.096-.052.092-.052.088-.053.083-.051.079-.052.074-.052.07-.051.065-.051.06-.051.056-.05.051-.05.023-.024.023-.025.021-.024.02-.024.019-.024.018-.024.017-.024.015-.023.014-.024.013-.023.012-.023.01-.023.01-.022.008-.022.006-.022.006-.022.004-.022.004-.021.001-.021.001-.021v-4.127l-.077.055-.08.053-.083.054-.085.053-.087.052-.09.052-.093.051-.095.05-.097.05-.1.049-.102.049-.105.048-.106.047-.109.047-.111.046-.114.045-.115.045-.118.044-.12.043-.122.042-.124.042-.126.041-.128.04-.13.04-.132.038-.134.038-.135.037-.138.037-.139.035-.142.035-.143.034-.144.033-.147.032-.148.031-.15.03-.151.03-.153.029-.154.027-.156.027-.158.026-.159.025-.161.024-.162.023-.163.022-.165.021-.166.02-.167.019-.169.018-.169.017-.171.016-.173.015-.173.014-.175.013-.175.012-.177.011-.178.01-.179.008-.179.008-.181.006-.182.005-.182.004-.184.003-.184.002h-.37l-.184-.002-.184-.003-.182-.004-.182-.005-.181-.006-.179-.008-.179-.008-.178-.01-.176-.011-.176-.012-.175-.013-.173-.014-.172-.015-.171-.016-.17-.017-.169-.018-.167-.019-.166-.02-.165-.021-.163-.022-.162-.023-.161-.024-.159-.025-.157-.026-.156-.027-.155-.027-.153-.029-.151-.03-.15-.03-.148-.031-.146-.032-.145-.033-.143-.034-.141-.035-.14-.035-.137-.037-.136-.037-.134-.038-.132-.038-.13-.04-.128-.04-.126-.041-.124-.042-.122-.042-.12-.044-.117-.043-.116-.045-.113-.045-.112-.046-.109-.047-.106-.047-.105-.048-.102-.049-.1-.049-.097-.05-.095-.05-.093-.052-.09-.051-.087-.052-.085-.053-.083-.054-.08-.054-.077-.054v4.127zm0-5.654v.011l.001.021.003.021.004.021.005.022.006.022.007.022.009.022.01.022.011.023.012.023.013.023.015.024.016.023.017.024.018.024.019.024.021.024.022.024.023.025.024.024.052.05.056.05.061.05.066.051.07.051.075.052.079.051.084.052.088.052.092.052.097.052.102.052.105.052.11.051.114.051.119.052.123.05.127.051.131.05.135.049.139.049.144.048.147.048.152.047.155.046.16.045.163.045.167.044.171.042.176.042.178.04.183.04.187.038.19.037.194.036.197.034.202.033.204.032.209.03.212.028.216.027.219.025.222.024.226.022.23.02.233.018.236.016.24.014.243.012.246.01.249.008.253.006.256.003.259.001.26-.001.257-.003.254-.006.25-.008.247-.01.244-.012.241-.015.237-.016.233-.018.231-.02.226-.022.224-.024.22-.025.216-.027.212-.029.21-.03.205-.032.202-.033.198-.035.194-.036.191-.037.187-.039.183-.039.179-.041.175-.042.172-.043.168-.044.163-.045.16-.045.155-.047.152-.047.148-.048.143-.048.139-.05.136-.049.131-.05.126-.051.123-.051.118-.051.114-.052.11-.052.106-.052.101-.052.096-.052.092-.052.088-.052.083-.052.079-.052.074-.051.07-.052.065-.051.06-.05.056-.051.051-.049.023-.025.023-.024.021-.025.02-.024.019-.024.018-.024.017-.024.015-.023.014-.023.013-.024.012-.022.01-.023.01-.023.008-.022.006-.022.006-.022.004-.021.004-.022.001-.021.001-.021v-4.139l-.077.054-.08.054-.083.054-.085.052-.087.053-.09.051-.093.051-.095.051-.097.05-.1.049-.102.049-.105.048-.106.047-.109.047-.111.046-.114.045-.115.044-.118.044-.12.044-.122.042-.124.042-.126.041-.128.04-.13.039-.132.039-.134.038-.135.037-.138.036-.139.036-.142.035-.143.033-.144.033-.147.033-.148.031-.15.03-.151.03-.153.028-.154.028-.156.027-.158.026-.159.025-.161.024-.162.023-.163.022-.165.021-.166.02-.167.019-.169.018-.169.017-.171.016-.173.015-.173.014-.175.013-.175.012-.177.011-.178.009-.179.009-.179.007-.181.007-.182.005-.182.004-.184.003-.184.002h-.37l-.184-.002-.184-.003-.182-.004-.182-.005-.181-.007-.179-.007-.179-.009-.178-.009-.176-.011-.176-.012-.175-.013-.173-.014-.172-.015-.171-.016-.17-.017-.169-.018-.167-.019-.166-.02-.165-.021-.163-.022-.162-.023-.161-.024-.159-.025-.157-.026-.156-.027-.155-.028-.153-.028-.151-.03-.15-.03-.148-.031-.146-.033-.145-.033-.143-.033-.141-.035-.14-.036-.137-.036-.136-.037-.134-.038-.132-.039-.13-.039-.128-.04-.126-.041-.124-.042-.122-.043-.12-.043-.117-.044-.116-.044-.113-.046-.112-.046-.109-.046-.106-.047-.105-.048-.102-.049-.1-.049-.097-.05-.095-.051-.093-.051-.09-.051-.087-.053-.085-.052-.083-.054-.08-.054-.077-.054v4.139zm0-5.666v.011l.001.02.003.022.004.021.005.022.006.021.007.022.009.023.01.022.011.023.012.023.013.023.015.023.016.024.017.024.018.023.019.024.021.025.022.024.023.024.024.025.052.05.056.05.061.05.066.051.07.051.075.052.079.051.084.052.088.052.092.052.097.052.102.052.105.051.11.052.114.051.119.051.123.051.127.05.131.05.135.05.139.049.144.048.147.048.152.047.155.046.16.045.163.045.167.043.171.043.176.042.178.04.183.04.187.038.19.037.194.036.197.034.202.033.204.032.209.03.212.028.216.027.219.025.222.024.226.021.23.02.233.018.236.017.24.014.243.012.246.01.249.008.253.006.256.003.259.001.26-.001.257-.003.254-.006.25-.008.247-.01.244-.013.241-.014.237-.016.233-.018.231-.02.226-.022.224-.024.22-.025.216-.027.212-.029.21-.03.205-.032.202-.033.198-.035.194-.036.191-.037.187-.039.183-.039.179-.041.175-.042.172-.043.168-.044.163-.045.16-.045.155-.047.152-.047.148-.048.143-.049.139-.049.136-.049.131-.051.126-.05.123-.051.118-.052.114-.051.11-.052.106-.052.101-.052.096-.052.092-.052.088-.052.083-.052.079-.052.074-.052.07-.051.065-.051.06-.051.056-.05.051-.049.023-.025.023-.025.021-.024.02-.024.019-.024.018-.024.017-.024.015-.023.014-.024.013-.023.012-.023.01-.022.01-.023.008-.022.006-.022.006-.022.004-.022.004-.021.001-.021.001-.021v-4.153l-.077.054-.08.054-.083.053-.085.053-.087.053-.09.051-.093.051-.095.051-.097.05-.1.049-.102.048-.105.048-.106.048-.109.046-.111.046-.114.046-.115.044-.118.044-.12.043-.122.043-.124.042-.126.041-.128.04-.13.039-.132.039-.134.038-.135.037-.138.036-.139.036-.142.034-.143.034-.144.033-.147.032-.148.032-.15.03-.151.03-.153.028-.154.028-.156.027-.158.026-.159.024-.161.024-.162.023-.163.023-.165.021-.166.02-.167.019-.169.018-.169.017-.171.016-.173.015-.173.014-.175.013-.175.012-.177.01-.178.01-.179.009-.179.007-.181.006-.182.006-.182.004-.184.003-.184.001-.185.001-.185-.001-.184-.001-.184-.003-.182-.004-.182-.006-.181-.006-.179-.007-.179-.009-.178-.01-.176-.01-.176-.012-.175-.013-.173-.014-.172-.015-.171-.016-.17-.017-.169-.018-.167-.019-.166-.02-.165-.021-.163-.023-.162-.023-.161-.024-.159-.024-.157-.026-.156-.027-.155-.028-.153-.028-.151-.03-.15-.03-.148-.032-.146-.032-.145-.033-.143-.034-.141-.034-.14-.036-.137-.036-.136-.037-.134-.038-.132-.039-.13-.039-.128-.041-.126-.041-.124-.041-.122-.043-.12-.043-.117-.044-.116-.044-.113-.046-.112-.046-.109-.046-.106-.048-.105-.048-.102-.048-.1-.05-.097-.049-.095-.051-.093-.051-.09-.052-.087-.052-.085-.053-.083-.053-.08-.054-.077-.054v4.153zm8.74-8.179l-.257.004-.254.005-.25.008-.247.011-.244.012-.241.014-.237.016-.233.018-.231.021-.226.022-.224.023-.22.026-.216.027-.212.028-.21.031-.205.032-.202.033-.198.034-.194.036-.191.038-.187.038-.183.04-.179.041-.175.042-.172.043-.168.043-.163.045-.16.046-.155.046-.152.048-.148.048-.143.048-.139.049-.136.05-.131.05-.126.051-.123.051-.118.051-.114.052-.11.052-.106.052-.101.052-.096.052-.092.052-.088.052-.083.052-.079.052-.074.051-.07.052-.065.051-.06.05-.056.05-.051.05-.023.025-.023.024-.021.024-.02.025-.019.024-.018.024-.017.023-.015.024-.014.023-.013.023-.012.023-.01.023-.01.022-.008.022-.006.023-.006.021-.004.022-.004.021-.001.021-.001.021.001.021.001.021.004.021.004.022.006.021.006.023.008.022.01.022.01.023.012.023.013.023.014.023.015.024.017.023.018.024.019.024.02.025.021.024.023.024.023.025.051.05.056.05.06.05.065.051.07.052.074.051.079.052.083.052.088.052.092.052.096.052.101.052.106.052.11.052.114.052.118.051.123.051.126.051.131.05.136.05.139.049.143.048.148.048.152.048.155.046.16.046.163.045.168.043.172.043.175.042.179.041.183.04.187.038.191.038.194.036.198.034.202.033.205.032.21.031.212.028.216.027.22.026.224.023.226.022.231.021.233.018.237.016.241.014.244.012.247.011.25.008.254.005.257.004.26.001.26-.001.257-.004.254-.005.25-.008.247-.011.244-.012.241-.014.237-.016.233-.018.231-.021.226-.022.224-.023.22-.026.216-.027.212-.028.21-.031.205-.032.202-.033.198-.034.194-.036.191-.038.187-.038.183-.04.179-.041.175-.042.172-.043.168-.043.163-.045.16-.046.155-.046.152-.048.148-.048.143-.048.139-.049.136-.05.131-.05.126-.051.123-.051.118-.051.114-.052.11-.052.106-.052.101-.052.096-.052.092-.052.088-.052.083-.052.079-.052.074-.051.07-.052.065-.051.06-.05.056-.05.051-.05.023-.025.023-.024.021-.024.02-.025.019-.024.018-.024.017-.023.015-.024.014-.023.013-.023.012-.023.01-.023.01-.022.008-.022.006-.023.006-.021.004-.022.004-.021.001-.021.001-.021-.001-.021-.001-.021-.004-.021-.004-.022-.006-.021-.006-.023-.008-.022-.01-.022-.01-.023-.012-.023-.013-.023-.014-.023-.015-.024-.017-.023-.018-.024-.019-.024-.02-.025-.021-.024-.023-.024-.023-.025-.051-.05-.056-.05-.06-.05-.065-.051-.07-.052-.074-.051-.079-.052-.083-.052-.088-.052-.092-.052-.096-.052-.101-.052-.106-.052-.11-.052-.114-.052-.118-.051-.123-.051-.126-.051-.131-.05-.136-.05-.139-.049-.143-.048-.148-.048-.152-.048-.155-.046-.16-.046-.163-.045-.168-.043-.172-.043-.175-.042-.179-.041-.183-.04-.187-.038-.191-.038-.194-.036-.198-.034-.202-.033-.205-.032-.21-.031-.212-.028-.216-.027-.22-.026-.224-.023-.226-.022-.231-.021-.233-.018-.237-.016-.241-.014-.244-.012-.247-.011-.25-.008-.254-.005-.257-.004-.26-.001-.26.001z" transform="scale(.5)"></path></symbol></defs><defs><symbol height="24" id="clock" width="24"><path d="M12 2c5.514 0 10 4.486 10 10s-4.486 10-10 10-10-4.486-10-10 4.486-10 10-10zm0-2c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm5.848 12.459c.202.038.202.333.001.372-1.907.361-6.045 1.111-6.547 1.111-.719 0-1.301-.582-1.301-1.301 0-.512.77-5.447 1.125-7.445.034-.192.312-.181.343.014l.985 6.238 5.394 1.011z" transform="scale(.5)"></path></symbol></defs><defs><marker id="arrowhead" markerheight="12" markerunits="userSpaceOnUse" markerwidth="12" orient="auto-start-reverse" refx="7.9" refy="5"><path d="M -1 0 L 10 5 L 0 10 z"></path></marker></defs><defs><marker id="crosshead" markerheight="8" markerwidth="15" orient="auto" refx="4" refy="4.5"><path d="M 1,2 L 6,7 M 6,2 L 1,7" fill="none" stroke="#000000" stroke-width="1pt" style="stroke-dasharray: 0, 0;"></path></marker></defs><defs><marker id="filled-head" markerheight="28" markerwidth="20" orient="auto" refx="15.5" refy="7"><path d="M 18,7 L9,13 L14,7 L9,1 Z"></path></marker></defs><defs><marker id="sequencenumber" markerheight="40" markerwidth="60" orient="auto" refx="15" refy="15"><circle cx="15" cy="15" r="6"></circle></marker></defs><g><rect class="note" fill="#EDF2AE" height="40" stroke="#666" width="260" x="-55" y="235"></rect><text alignment-baseline="middle" class="noteText" dominant-baseline="middle" dy="1em" style="font-family: ui-sans-serif, system-ui, sans-serif; font-size: 16px; font-weight: 400;" text-anchor="middle" x="75" y="240"><tspan x="75">拿到 WebSearch 的完整 schema</tspan></text></g><text alignment-baseline="middle" class="messageText" dominant-baseline="middle" dy="1em" style="font-family: ui-sans-serif, system-ui, sans-serif; font-size: 16px; font-weight: 400;" text-anchor="middle" x="289" y="80">① 请求</text><text alignment-baseline="middle" class="messageText" dominant-baseline="middle" dy="1em" style="font-family: ui-sans-serif, system-ui, sans-serif; font-size: 16px; font-weight: 400;" text-anchor="middle" x="289" y="100">tools 含 ToolSearch</text><text alignment-baseline="middle" class="messageText" dominant-baseline="middle" dy="1em" style="font-family: ui-sans-serif, system-ui, sans-serif; font-size: 16px; font-weight: 400;" text-anchor="middle" x="289" y="120">deferred 列表里有 WebSearch</text><line class="messageLine0" marker-end="url(#arrowhead)" stroke="none" stroke-width="2" style="fill: none;" x1="76" x2="501" y1="155" y2="155"></line><text alignment-baseline="middle" class="messageText" dominant-baseline="middle" dy="1em" style="font-family: ui-sans-serif, system-ui, sans-serif; font-size: 16px; font-weight: 400;" text-anchor="middle" x="292" y="170">② tool_use: ToolSearch(select:WebSearch)</text><text alignment-baseline="middle" class="messageText" dominant-baseline="middle" dy="1em" style="font-family: ui-sans-serif, system-ui, sans-serif; font-size: 16px; font-weight: 400;" text-anchor="middle" x="292" y="190">「先帮我把 WebSearch 的 schema 拿过来」</text><line class="messageLine1" marker-end="url(#arrowhead)" stroke="none" stroke-width="2" style="stroke-dasharray: 3, 3; fill: none;" x1="504" x2="79" y1="225" y2="225"></line><text alignment-baseline="middle" class="messageText" dominant-baseline="middle" dy="1em" style="font-family: ui-sans-serif, system-ui, sans-serif; font-size: 16px; font-weight: 400;" text-anchor="middle" x="289" y="290">③ 请求</text><text alignment-baseline="middle" class="messageText" dominant-baseline="middle" dy="1em" style="font-family: ui-sans-serif, system-ui, sans-serif; font-size: 16px; font-weight: 400;" text-anchor="middle" x="289" y="310">tool_result 把 WebSearch 的 schema 返回给模型</text><line class="messageLine0" marker-end="url(#arrowhead)" stroke="none" stroke-width="2" style="fill: none;" x1="76" x2="501" y1="345" y2="345"></line><text alignment-baseline="middle" class="messageText" dominant-baseline="middle" dy="1em" style="font-family: ui-sans-serif, system-ui, sans-serif; font-size: 16px; font-weight: 400;" text-anchor="middle" x="292" y="360">④ tool_use: WebSearch(query: "...")</text><text alignment-baseline="middle" class="messageText" dominant-baseline="middle" dy="1em" style="font-family: ui-sans-serif, system-ui, sans-serif; font-size: 16px; font-weight: 400;" text-anchor="middle" x="292" y="380">「现在我能正确调 WebSearch 了」</text><line class="messageLine1" marker-end="url(#arrowhead)" stroke="none" stroke-width="2" style="stroke-dasharray: 3, 3; fill: none;" x1="504" x2="79" y1="415" y2="415"></line></svg>

模型在第一轮其实只看到名字、看不到 description，怎么决定该拉哪个？靠两件事配合：**命名约定**和 **`ToolSearch` 的模糊检索能力**。

deferred tools 的名字设计成自描述的（`WebSearch` / `mcp__chrome-devtools__click`），看一眼就能猜个大概。

猜不准时 `ToolSearch` 还支持按关键词模糊搜，比如 `ToolSearch({query: "email send"})` 会把所有跟「邮件、发送」相关的工具按相关性返回。

这就好比你不知道某个服务的具体名字，然后可以去搜索引擎上搜索关键词，找到相关的服务。

### MCP server 使用说明

如果你接了 MCP 服务器，每个 server 自己写的「使用说明」会被汇总在这一段。本次抓包里只接了一个 context7（一个用来查询技术文档的 MCP server）：

```
<system-reminder>
# MCP Server Instructions

The following MCP servers have provided instructions for how to use their
tools and resources:

## plugin:context7:context7
Use this server to fetch current documentation whenever the user asks about
a library, framework, SDK, API, CLI tool, or cloud service -- even well-known
ones like React, Next.js, Prisma, Express, Tailwind, Django, or Spring Boot.
This includes API syntax, configuration, version migration ...
Prefer this over web search for library docs.

Do not use for: refactoring, writing scripts from scratch, debugging business
logic, code review, or general programming concepts.
</system-reminder>
```

这段 reminder 里的内容，正是每个 MCP server 在 [initialize 握手](https://labuladong.online/zh/ai-coding/basics/mcp-protocol/) 响应里给的 `instructions` 字段。Claude Code 启动时分别给每个已接入的 server 发 `initialize` 握手请求，把响应里的 `instructions` 收集起来，汇总成这一段 reminder 塞进 user content。

注意这是 **server 粒度** 的元信息，不是单个工具的 description，所以单独成段。一个 MCP server 通常提供多个工具（例如 context7 就提供 `query-docs` 和 `resolve-library-id` 两个），`instructions` 说的是「整个 server 在什么场景下用」「为啥优先选我而不是 `WebSearch`」。

MCP Server 提供的工具的使用说明则写在自己的 `description` 字段里，回答的是「这个具体工具怎么调、参数啥意思」。比如 [动手开发 MCP 工具](https://labuladong.online/zh/ai-coding/basics/mcp-tool/) 里那个 FastMCP 的例子，`@mcp.tool()` 装饰器会把函数的类型标注和 docstring 自动转成 schema，工具作者把代码注释写好，模型那边就有 description 可读。

每个工具的 description 存储在 schema 中，要等模型决定用某个 deferred tool 时，`ToolSearch` 才会把 schema 拉过来。

### skills 清单

这一段差不多占了整个请求体的三分之一，是当前会话能用的 skills 清单。开头是这样：

```
<system-reminder>
The following skills are available for use with the Skill tool:

- update-config: Use this skill to configure the Claude Code harness via
  settings.json. Automated behaviors ("from now on when X", "each time X",
  "whenever X", "before/after X") require hooks configured in settings.json ...
- keybindings-help: Use when the user wants to customize keyboard shortcuts ...
- simplify: Review changed code for reuse, quality, and efficiency, then fix
  any issues found.
- claude-api: Build, debug, and optimize Claude API / Anthropic SDK apps.
  Apps built with this skill should include prompt caching ...

... （后面还有几十个）

</system-reminder>
```

每个 skill 一行，名字 + 一段描述。注意这只是「目录」，不是 skill 的完整定义。

真正 skill 的具体执行逻辑（包含哪些步骤、要用什么子工具）等模型决定要用某个 skill 时，再通过 `Skill` 工具去加载完整内容，和 deferred tools 是同一种懒加载思路。

为什么这段这么大？因为 skills 是 Claude Code 强大扩展性的核心。

我自己装了几十个 skill（操作浏览器、开发前端页面、处理邮件...），Claude Code 自己也有一些内置 skill，比如上面显示的 `update-config` 等，是用来帮助用户配置 Claude Code 的。每个 skill 名字 + 描述大概 200~300 字符，加起来就有上万字符了。

[用 Skills 定制你的 AI 工作流](https://labuladong.online/zh/ai-coding/claude-code/skills/) 那篇详细讲过 skill 怎么写，这里我们只关心它在请求体里以什么形式出现。

### `CLAUDE.md` 的内容

在我的示例中，并没有写 project 维度的 `CLAUDE.md` 文件，所以请求中只有 `~/.claude/CLAUDE.md` 里写的全局偏好：

```
<system-reminder>
As you answer the user's questions, you can use the following context:
# claudeMd
Codebase and user instructions are shown below. Be sure to adhere to these
instructions. IMPORTANT: These instructions OVERRIDE any default behavior
and you MUST follow them exactly as written.

Contents of /Users/labuladong/.claude/CLAUDE.md (user's private global
instructions for all projects):

- 所有新建的 python 脚本，都用现代化的 uv 环境管理工具进行初始化和运行
- 有任何不确定的地方，就用 askUserQuestion 询问用户
- 启动并发 Agent 时，最多不要超过 5 个
- ...
</system-reminder>
```

**这就是 [Claude Code 的常用技巧](https://labuladong.online/zh/ai-coding/claude-code/useful-tips/) 里讲过的 `CLAUDE.md` 机制的底层实现**。

那篇里说 Claude Code 启动时会自动读 `~/.claude/CLAUDE.md`、项目根目录的 `CLAUDE.md` 等几个位置的文件，遵循其中记录的个人偏好、项目规范。

这里你就能看到原理了：所有 `CLAUDE.md` 内容被打包成一段 `<system-reminder>` 塞进上下文，而且明确说明 `These instructions OVERRIDE any default behavior`，所以 Claude Code 就会按照你的这些规则来工作。

### 真正的用户输入

整个 108KB 走完了，最后才是用户敲进去的两个字节 `hi`：

```
{
  "type": "text",
  "text": "hi",
  "cache_control": { "type": "ephemeral", "ttl": "1h" }
}
```

注意它也带了 `cache_control` 字段，作用是把整个请求（4 段 system + tools + user content 全部 5 段）作为一个完整前缀打包写入缓存。

用户继续在这个 session 输入新消息时，这一大段还能整体命中 Prompt Cache，节省 token 成本。

## 请求响应

服务端响应是标准的 SSE [流式响应](https://labuladong.online/zh/ai-coding/basics/streaming-response/)，模型最终回了一句「你好！有什么我可以帮你的吗？」。

末尾的 `message_delta` 事件里的 `usage` 字段是这次请求的 token 消耗情况：

```
"usage": {
  "input_tokens": 6,
  "cache_creation_input_tokens": 22176,
  "cache_read_input_tokens": 16071,
  "output_tokens": 21,
  "cache_creation": {
    "ephemeral_5m_input_tokens": 0,
    "ephemeral_1h_input_tokens": 22176
  }
}
```

我们在 [和 LLM 交互：messages 数组和 token](https://labuladong.online/zh/ai-coding/basics/messages-and-tokens/) 里介绍了 token 计费和 Prompt Cache，最后提了一下「自动缓存」和「手动缓存」的区别，这里就能看出来，因为 Anthropic 的接口就是手动缓存的。

对于这种手动缓存的方式，就有「缓存写入」和「缓存读取」的两个概念。

缓存读取其实就是命中了 Prompt Cache，token 价格便宜；**而缓存写入是要求服务器将指定前缀写入缓存，token 价格会更贵**。

前面的请求体中可以看到 `cache_control` 这个字段：

```
"messages": [{
  "role": "user",
  "content": [
    // ...
    {
      "type": "text",
      "text": "hi",
      "cache_control": { "type": "ephemeral", "ttl": "1h" }
    }
  ]
}]
```

这就是缓存控制字段，表示将这条消息以及之前的所有消息进行缓存，过期时间为 1 小时。

简单分析一下 `usage` 字段：

- `input_tokens: 6`：这次请求里既没命中、也没写入缓存的 token（比如某些动态拼装的内容没落在缓存前缀里），按输入标准价计费
- `output_tokens: 21`：模型输出的 21 个 token，对应那句「你好！...」，按输出标准价计费
- `ephemeral_5m_input_tokens: 0`：缓存写入（5min 过期）的 token，我们这个请求中没有
- `ephemeral_1h_input_tokens: 22176`：缓存写入（1h 过期）的 token，我们这次写入了 22176 个 token 缓存

[官方文档](https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching) 有详细的价格，目前来看缓存写入 5min 的价格是输入标准价的 1.25 倍，缓存写入 1h 的价格是输入标准价的 2 倍，缓存读取的价格是输入标准价的 0.1 倍。

**所以如果你给 [Claude Code 接入 API 计费](https://labuladong.online/zh/ai-coding/claude-code/install-and-use/)，就会发现第一条消息花费比较高，这就是因为第一条消息一般无法命中缓存，同时又叠加了缓存写入的成本**。但继续聊下去的话，大部分内容都能命中缓存，成本会大幅降低。

下一篇我们进入 system 数组里那 9925 字符的主 system prompt，看看 Claude Code 这个工业级 agent 的「主人格」到底是怎么写的。
