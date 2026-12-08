> 原文：[https://labuladong.online/zh/ai-coding/claude-code/auto-memory/](https://labuladong.online/zh/ai-coding/claude-code/auto-memory/)

# Claude Code 自动记忆系统

> 一句话总结 Claude Code 会把你的偏好和项目经验记在 markdown 文件里，下次开新会话时自动放进上下文，所以用得越久，它越了解你的项目和习惯。

用 Claude Code 在一个项目里干活时间长了，会发现一个有意思的现象：

早期我得手把手告诉它「部署前要用 xxx 命令跑测试，然后用 xxx 命令部署，部署完之后用 xxx 命令查看日志」。但用了几周之后，我只要说一句「部署到线上」，它自己就知道完整的部署流程，连监控的命令都不用我提。

这并不是模型变聪明了，而是 **Claude Code 实现了一套记忆系统维护开发经验和用户的偏好**。

它会默默记录你的开发偏好、遇到过的问题，下次会话启动时这些东西就被自动注入回上下文，所以模型就拥有了长期的、持续更新的记忆。

**不要小看这个能力，这种持久化记忆是成熟 AI 产品的关键能力，是用户忠诚度的核心**。

一个工具用熟了之后，它越来越懂你，你换个工具就得从头再教一遍：偏好、惯用命令、项目部署方式、遇到过的问题，全得重新讲。用户迁移到其他工具要付出较高的代价，用户粘性自然就高了。

本文就拆解 Claude Code 看它是怎么实现的，挑出 5 条最值得借鉴的工程做法逐个讲，你以后自己写 Agent 时可以参考。

## 整体机制概览

讲细节之前先说清楚 auto memory 到底是什么。它不是一个特殊的工具，你不会看到类似 `memory_save` 这样的工具。

它是一套机制，本质上就是两件事：**写入记忆**和**读取记忆**。这两件事听起来简单，细节上却很有讲究。

比如什么内容适合作为记忆跨会话保留？记太多会浪费 token，记少了记忆系统就形同虚设了。

还有，记忆怎么保存，以什么结构保存？什么时候读取记忆？记忆内容怎么注入到上下文？这些都需要仔细考虑。

下面我们来看看 Claude Code 是怎么做的。

### 记忆存在哪

如何存储记忆内容，第一反应可能是用数据库？其实都不需要。Claude Code 的存储方案极其朴素，**每条记忆就是一个 markdown 文件**，存在本地用户目录里。

举个例子，假设你的工作目录是：

```
/Users/alice/code/awesome-app
```

那么 Claude Code 对应的 memory 目录就是：

```
~/.claude/projects/-Users-alice-code-awesome-app/memory/
```

> 重要 Claude Code 基于项目绝对路径生成记忆目录的路径，虽然简单实用，但有个问题： 如果你修改了项目路径上任意目录的名字，或者移动了项目目录，Claude Code 会把它当成一个没有任何记忆的新项目 。只能手动修改 ~/.claude/projects/ 下的记忆目录名，才能找回记忆。

走进这个目录看一下，里面长这样：

```
~/.claude/projects/-Users-alice-code-awesome-app/memory/
├── MEMORY.md
├── user_role.md
├── feedback_run_tests.md
├── reference_deploy_dashboard.md
└── project_login_refactor.md
```

目录里 `MEMORY.md` 比较特殊，它不是记忆本体，而是一份扁平的索引清单，每一行指向一个真正的记忆文件。它大概长这样：

```
# Project Memory

## 开发流程

- [改完代码要跑测试](feedback_run_tests.md) — 修改后运行 `npm run test`，新功能同步加测试

## 用户身份

- [编程初学者](user_role.md) — 用户是编程初学者，解释技术概念要从基础讲起

## 项目背景

- [登录功能重构](project_login_refactor.md) — 因为要使用新的技术栈，所以需要重构登录功能

## 外部资源

- [部署监控页面](reference_deploy_dashboard.md) — 在 Grafana 上看服务状态
```

每行格式固定为 标题和链接 + 一句话描述，按主题用 `##` 分组。

模型每轮对话都能看到这份索引，所以它一上来就知道「自己手头有哪些主题的记忆」，需要细节的话再去翻对应文件。

`MEMORY.md` 索引指向的每个 `.md` 记忆文件由两部分组成：顶部用 YAML frontmatter 标元信息（`name` / `description` / `type`），下面是 markdown 正文，写记忆本体。

比如目录例子里的 `user_role.md` 可能长这样：

```
---
name: 编程初学者
description: 用户是编程初学者，解释技术概念要从基础讲起
type: user
---

用户刚开始学编程，对很多基础概念还不熟悉。回答时多举具体例子，少用术语，必要时把代码逐行注释清楚，不要直接甩一段复杂代码过去。
```

frontmatter 里只有 3 个字段：

- `name`：记忆标题，写到 MEMORY.md 索引里给人看的
- `description`：一句话摘要，召回记忆时会看这一行决定要不要把正文注入上下文
- `type`：4 种值之一（user / feedback / project / reference），决定这条记忆属于哪一类

正文格式没硬性要求，写成普通 markdown 就行。不过 feedback 和 project 类型的记忆有一套约定的正文结构，下面会专门讲。

### 写入记忆

Claude Code 什么时候会写入记忆文件？**完全靠 system prompt 注入的一段指令来驱动**。

每次启动 Claude Code 时，系统都会把这段指令拼到 system prompt 里，告诉模型有哪个目录可以读写、什么时候该往里写。

Prompt 的内容大致长这样：

```
# auto memory

You have a persistent, file-based memory system at `/.../memory/`.
This directory already exists — write to it directly with the Write
tool (do not run mkdir or check for its existence).

You should build up this memory system over time so that future
conversations can have a complete picture of who the user is, how
they'd like to collaborate with you, what behaviors to avoid or
repeat, and the context behind the work the user gives you.

## Types of memory
<types>
  <type>
    <name>user</name>
    <description>Contain information about the user's role, goals,
      responsibilities, and knowledge...</description>
    <when_to_save>When you learn any details about the user's role,
      preferences, responsibilities, or knowledge</when_to_save>
    <how_to_use>...</how_to_use>
    <examples>...</examples>
  </type>
  <type><name>feedback</name> ...</type>
  <type><name>project</name> ...</type>
  <type><name>reference</name> ...</type>
</types>

## What NOT to save in memory
- Code patterns, conventions, architecture, file paths, or project
  structure — these can be derived by reading the current project state.
- Git history, recent changes — `git log` / `git blame` are authoritative.
- Debugging solutions or fix recipes — the fix is in the code.
- Anything already documented in CLAUDE.md files.
- Ephemeral task details: in-progress work, temporary state...

## How to save memories
**Step 1** — write the memory to its own file (e.g., `user_role.md`,
`feedback_testing.md`) using this frontmatter format:

  ---
  name: {{memory name}}
  description: {{one-line description — be specific}}
  type: {{user, feedback, project, reference}}
  ---

  {{memory content — for feedback/project types, structure as:
  rule/fact, then **Why:** and **How to apply:** lines}}

**Step 2** — add a pointer to that file in `MEMORY.md` (an index,
not a memory): `- [Title](file.md) — one-line hook`
```

这段指令把模型该做的事写得很细：

- 记忆目录在哪、目录已建好（不必 ls 或 mkdir 确认，这是为了避免模型把回合数浪费在反复确认目录上）
- 记忆只能是 4 种固定类型（`user` / `feedback` / `project` / `reference`），每种类型都附了 `when_to_save`、`how_to_use`、`examples` 三块说明
- 显式列出什么不该记：代码风格、架构、git 历史这些读源码就能知道的内容不要存
- 每条记忆写成独立的 markdown 文件，同时还要在 `MEMORY.md` 索引里加一行

模型在对话过程中如果触发了上面任何一个 `when_to_save` 条件（比如你纠正了它一个错误习惯、或者透露了某个项目背景），就直接用平时改代码的 Write 工具把 markdown 写到目录里。

当然，有时候模型可能会忘记记录，Claude Code 还有一个兜底的后台复查机制，后面会讲。

### 读取记忆

读取分两层：

**第一层是 `MEMORY.md` 索引**。`MEMORY.md` 是一份「全局目录」，每条记忆只占一行：标题 + 一句摘要。

这个索引会拼接到上面那段 system prompt 的末尾，每轮对话都全量注入，让模型先有个「自己有哪些主题的记忆」的全局印象，但还看不到具体内容。

**第二层是记忆原文的按需召回**。每次你发新消息时，系统会扫一遍 memory 目录，把每个文件的 frontmatter 摘要凑成清单，**单独起一个线程请求大模型**，把清单和你当前的问题丢过去，让模型挑出最多 5 个最相关的文件名，输出格式锁成 JSON 避免模型胡说。

挑中的记忆随后被读出来，作为附加消息插到你的真实消息前面。

注意挑选这一步只看 frontmatter 不读全文，开销很小。分两层的好处是省 token，记忆积累多了也不会每轮都全量注入。

被注入后模型实际看到的 messages 数组大概长这样：

```
[
  # ... 历史消息 ...

  # ↓ 召回的记忆 1：被包成一条独立的 user message
  {
    role: 'user',
    isMeta: true,
    content:
      '<system-reminder>\n' +
      'Memory (saved 3 days ago): /path/feedback_run_tests.md:\n\n' +
      '---\n' +
      'name: 改完代码要跑测试\n' +
      'description: 修改代码后需要跑 npm run test:run\n' +
      'type: feedback\n' +
      '---\n\n' +
      '修改代码后必须运行 `npm run test:run` 验证...\n' +
      '</system-reminder>'
  },

  # ↓ 召回的记忆 2
  {
    role: 'user',
    isMeta: true,
    content: '<system-reminder>\nMemory (saved 2 days ago): ...</system-reminder>'
  },

  # ↓ 这才是你真正输入的那条
  { role: 'user', content: '部署到线上' }
]
```

几个关键点解释一下：

- 每条召回的记忆是一条独立 user message，插在用户实际输入的消息前面。
- `<system-reminder>` 标签是给模型读的：让模型在文本层面识别「这段是系统注入的提示，不是用户当下的指令」，避免把记忆内容当作用户要它执行的话
- `Memory (saved 3 days ago): <path>:` 是记忆消息的开头，带相对时间提示模型这条记忆有多旧，方便它判断要不要先验证再使用

所以你跟 Agent 说「部署到线上」时，过去积累的部署偏好、遇到过的问题全都自动出现在它的上下文里，看起来就像它「记得」一样。

**从工程视角看，记忆不过是一组本地 markdown 文件，加上一套「模型自动判断要记什么、用户提问时自动注入相关记忆」的机制**。

仅仅就是自动把记忆内容注入上下文，就能让用户感觉 Agent 越用越好用，是不是很简单？

所以 [LLM 和 Agent 的核心原理](https://labuladong.online/zh/ai-coding/basics/llm-and-agent/) 里说了，Agent 没啥神秘的，无非就是在 LLM 的上下文里做文章。

理解了这个大致原理，剩下的全是工程细节：哪些内容值得记、写入怎么保证不漏不重、过期记忆怎么标记、积累多了怎么合并。

下面就一个一个展开看看 Claude Code 是如何处理的。

## 哪些东西该记，哪些不该记

存储位置和目录结构上面概览说过了，这一节专门讲下记忆该记什么、不该记什么，这是整套系统最值得借鉴的设计。

Claude Code 把记忆归为 4 类，也就是 md 文件中的 `type` 字段：

- **user**：用户身份、目标、偏好、知识背景（比如用户是编程初学者，刚上手 Python 项目）
- **feedback**：用户对工作方式的纠正或确认（比如代码注释要用中文编写）
- **project**：项目当前在做什么、为什么做（比如最近在开发一个什么新功能，或者在解决一个什么 bug）
- **reference**：外部系统的引用（比如「项目 API 文档在 `https://api.example.com/docs`」、「Bug 列表在 GitHub Issues 上」）

feedback 和 project 类型的正文还规定了固定结构：「规则/事实 + **Why:** + **How to apply:**」三段。这个结构是 system prompt 里专门约束的，比如 feedback 类型对应的指令是这样写的：

```
<body_structure>Lead with the rule itself, then a **Why:** line
(the reason the user gave — often a past incident or strong
preference) and a **How to apply:** line (when/where this guidance
kicks in). Knowing *why* lets you judge edge cases instead of
blindly following the rule.</body_structure>
```

按这个要求写出来，一条 feedback 记忆就长这样：

```
---
name: 改完代码要跑测试
description: 修改代码后需要跑 `npm run test`，新功能要同步加测试
type: feedback
---

修改代码后必须运行 `npm run test` 验证，新增功能要同步补充测试用例。

**Why:** 用户在 PR review 里强调过这一点，原因是有一次背景 agent 改完直接交付，结果 CI 失败了。

**How to apply:** `src/` 下任何 `.ts` 文件被改动后，都要跑一次测试。
```

`Why:` 这一行的设计意图很关键：记下「为什么」才能在边界 case 里判断这条规则该不该应用，而不是死板照搬。

比如「代码注释用中文写」配上 Why「用户自己的母语是中文，个人项目没必要用英文」。下次模型要给一段开源项目的代码加注释时，根据 Why 能判断出「这次面向的是国际读者，应该用英文」，而不是盲目套规则。

这 4 种类型有一个共同特点：**都是从代码、git log、CLAUDE.md 推导不出来的东西**。

代码风格、架构、git 历史这些用 grep / git log / 读 CLAUDE.md 就能拿到，存到 memory 反而是噪音，挤占召回名额。

在 System Prompt 里还专门强调了一句：

```
These exclusions apply even when the user explicitly asks to
save. If they ask you to save a PR list or activity summary,
ask what was *surprising* or *non-obvious* about it — that is
the part worth keeping.
```

即使用户主动要求「把这次的 PR 列表记一下」「把今天的活动总结记一下」，模型也不能照单全收，而是要反问「这里面有什么是意外的、非显然的」，只把那部分记到 memory 里面。

因为 memory 不是日志、不是「记录发生了什么」，而是「记录可以指导未来行为的、不能从其他地方推断出来的事实」。

PR 列表、活动总结本身在 git log、issue 列表里已经能查到，再塞进 memory 就是浪费，把真正有用的偏好和经验淹没。这条边界一旦守不住，memory 就会变成无用信息的垃圾场。

## 前台写入和后台复查

接下来的问题是：什么时候写记忆？谁来写？

最容易想到的方案是给主对话装一个工具，让模型自己判断「这值得记」然后调工具。问题是模型不一定会主动调，你和它聊得起劲，它顾不上停下来记笔记。

Claude Code 的方案是开两条通道并行写：**一是在主对话直接写 memory，二是后台 agent 复查这一轮有没有漏记的**。

在和用户交互的主对话中，有 system prompt 引导，模型在他觉得有必要或者用户明确要求「把 XXX 记一下」的时候，会主动写入 memory。

但完全靠主模型自觉肯定不够保险，万一它聊嗨了忘了记呢？于是有了第二条通道。

每轮对话结束后，Claude Code 会启动一个后台 agent 去复查这一轮有没有该记的内容。

这个后台 agent 走的是 [Fork Agent](https://labuladong.online/zh/ai-coding/basics/fork-agent/) 机制：把主对话的 messages 数组完整复刻一份当起点，末尾追加一条「抽取记忆」的指令跑一次。

这样做的好处是能共享主对话的 [prompt cache](https://labuladong.online/zh/ai-coding/basics/messages-and-tokens/)，把复查任务的成本压到接近零。

后台 agent 是在后台静默执行的，它只负责把记忆文件保存起来，不会影响当前用户的对话，所以从用户视角看，完全无感。

## 用相对时间描述记忆的新鲜度

记忆积累久了一定会过期，如果把已经过期的、不准确的记忆内容注入到模型上下文，可能会误导模型做出错误的决策。

你 3 个月前告诉 Claude Code「我们用 webpack 打包」，后来切到 vite 了，但 memory 里那条还在。模型怎么知道这条已经不可信？

最直接的办法是给每条记忆加时间戳。但 Claude Code 没用类似 `2026-03-23` 这种结构化时间，注入进 prompt 时用的是自然语言：

刚写的记忆显示成 `today`，昨天写的显示成 `yesterday`，更久之前就显示成类似 `47 days ago` 这种相对天数。

为什么这样做？**因为模型对日期算术不敏感，看到 `2026-03-23` 它不会自动觉得「这是几个月前的」，但看到 `47 days ago` 就更容易判断这条记忆已经比较旧了**。

而且超过 1 天的记忆在注入时还会带一段额外警告：

```
This memory is ${d} days old. Memories are point-in-time observations, not live state — claims about code behavior or file:line citations may be outdated. Verify against current code before asserting as fact.
```

`${d}` 是实际天数，注入时会被替换成具体数字。大致意思是：「这条记忆已经 N 天了，不是实时状态，里面对代码行为、对文件行号的引用可能已经过期。在把它当事实陈述出去之前，先核对一下当前代码。」

system prompt 里还专门叮嘱模型：记忆里提到的文件路径要先检查是否存在，函数名要先 grep，别拿 memory 里的旧信息直接当事实回答用户：

```
## Before recommending from memory

A memory that names a specific function, file, or flag is a claim
that it existed *when the memory was written*. It may have been
renamed, removed, or never merged. Before recommending it:

- If the memory names a file path: check the file exists.
- If the memory names a function or flag: grep for it.
- If the user is about to act on your recommendation (not just
  asking about history), verify first.

"The memory says X exists" is not the same as "X exists now."

A memory that summarizes repo state (activity logs, architecture
snapshots) is frozen in time. If the user asks about *recent* or
*current* state, prefer `git log` or reading the code over recalling
the snapshot.
```

这段比新鲜度警告更具体：直接告诉模型「记忆里提到 X 不等于 X 现在还存在」，并把验证动作拆成两条可执行的指令，文件路径要 check、函数名要 grep。

## 后台定期合并，防止记忆碎片化

最后一个问题是记忆膨胀，主要有两种表现。

**一是 MEMORY.md 索引会越来越长**。索引每轮都全量注入，一旦失控 token 浪费很大，所以它有硬上限 200 行 + 25KB，超过任一限制就自动截断并附一段警告：

```
WARNING: MEMORY.md is 280 lines (limit: 200). Only part of it was loaded. Keep index entries to one line under ~200 chars; move detail into topic files.
```

这段警告每轮都跟 `MEMORY.md` 一起注入回模型上下文，模型看到索引超限就会在后续合并任务里把超长内容下沉到 topic 文件。

**二是随手记会自然碎片化**。A 会话写了一条「跟我说话用中文」，B 会话写了一条「代码注释也用中文」，C 会话又写了一条「commit 信息也用中文」。三条说的是同一件事（这个用户什么都希望用中文），但散在不同文件里。

时间长了 `MEMORY.md` 撑不下，topic 文件也越来越多。Claude Code 用一个定期合并机制处理这两个问题，这个机制有个生动的名字叫 **autoDream**，意思是趁你不忙时让 agent 自己回顾、整理记忆，和人睡觉时大脑整理记忆是一回事。

autoDream 合并记忆主要分 4 个阶段：

1. **盘点**：`ls` 当前 memory 目录，读 `MEMORY.md`，扫一眼现有 topic 文件，先搞清楚有啥
2. **收集**：看看哪些已有记忆和当前代码状态矛盾，必要时可以去翻会话历史文件，确定哪些记忆需要优化
3. **合并**：把同主题的多个文件合并、把相对日期改成绝对日期、删掉已经过期的记忆
4. **修剪**：让 `MEMORY.md` 保持在 200 行 + ~25KB 的目标内

第 3 阶段里特别值得拎出来说的是「相对日期改绝对日期」：你写记忆时随手写「一周后准备做 XXX」，过几天这个「一周后」就完全不知道是哪天了。所以合并阶段要把这种自然语言描述的时间改成绝对日期，避免歧义。

## 总结

回到开头那个体验：为什么我用熟了 Claude Code，跟它说一句「部署到线上」它就懂？

因为 Claude Code 在背后干了几件事：

- 用 markdown 文件维护了一套轻量的记忆系统，并结合 system prompt 和双通道写入机制自动记录有价值的记忆。
- `MEMORY.md` 全文注入 System Prompt 做记忆索引，同时每次用户对话时会自动注入相关的记忆内容，让模型在对话中随时获取记忆内容。
- 记录记忆的记录时间，提醒模型记忆的时效性。同时定期在后台清理、优化记忆文件，防止记忆碎片化。

每条单看都不复杂，加在一起就是工业级 Agent 该有的长期记忆。

Claude Code 的这套实现只是一个版本，现在主流 agent 几乎都自带长期记忆系统，存储位置、写入时机、召回策略各家都不一样，下一篇我会拆 Codex 是怎么做的，看它和 Claude Code 在哪些工程取舍上分了岔。

往更远看，agent 的记忆正在被「下沉」成一层独立的基础设施。

GitHub 上 [mem0](https://github.com/mem0ai/mem0)（5.5w+ stars，定位就是 Universal memory layer for AI Agents）和 [Letta](https://github.com/letta-ai/letta)（2.2w+ stars）这类项目都在做同一件事：把记忆从「某个工具的内部能力」剥离成「跨工具的共享层」。一份属于用户自己的记忆，应该能被任何 agent 读写，而不是被锁在单一工具里。

如果这件事做成了，AI 工具的竞争就不再围着「我能不能记住用户」转，而是回到「谁能更好地利用这份共享记忆」上。
