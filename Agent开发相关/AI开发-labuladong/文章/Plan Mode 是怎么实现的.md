> 原文：[https://labuladong.online/zh/ai-coding/claude-code/plan-mode/](https://labuladong.online/zh/ai-coding/claude-code/plan-mode/)

# Plan Mode 是怎么实现的

> 一句话总结 Plan Mode 只是几个工程手段的组合：通过 prompt 反复提醒模型只做规划、不改代码，只允许它把计划写进一个 plan 文件，负责探索和设计的子 agent 则直接拿掉了修改文件的工具。

[Claude Code 的权限检查是怎么实现的](https://labuladong.online/zh/ai-coding/claude-code/permission-check/) 结尾提到过一个反例：plan 模式同样是在限制 Claude 的行为，但它没走 hook + permissions 那套权限框架，而是用 prompt 加工具集裁剪组合实现的。这一篇就把这套「绕开权限框架」的方案拆开看。

Plan Mode 是 Claude Code 里相当好用的一个功能。按 Shift+Tab 切两次，状态栏出现 `plan mode` 之后，Claude 不会立刻动手改代码，而是先把实施计划写出来给你审，等你点确认才动手。对于稍复杂的任务，这个流程能省掉很多「写了一半发现方向不对要回滚」的麻烦。

你可能以为这背后是什么复杂的模型微调或者多 agent 编排，其实没那么玄，它就是几个简单的工程手段组合出来的效果。

## 先看看 codex 的 plan mode

讲 Claude Code 的细节之前，先顺手看看 OpenAI 的 codex 是怎么实现同类功能的，对比一下你能更清楚 Claude Code 多下了哪些功夫。

codex 也有 plan mode，切过去之后模型会先跟你聊清需求、设计方案，最后输出方案让你审批。整体思路和 Claude Code 一致，但实现方式简单很多。

codex 的 plan mode 几乎全靠一段 system prompt 约束模型行为，下面是这段 prompt 的原文：

```
# Plan Mode (Conversational)

You work in 3 phases, and you should *chat your way* to a great plan before
finalizing it. ...

## Execution vs. mutation in Plan Mode

You may explore and execute **non-mutating** actions that improve the plan.
You must not perform **mutating** actions.

### Allowed (non-mutating, plan-improving)
* Reading or searching files, configs, schemas, types, manifests, and docs
* Static analysis, inspection, and repo exploration
* Tests, builds, or checks that may write to caches or build artifacts ...

### Not allowed (mutating, plan-executing)
* Editing or writing files
* Running formatters or linters that rewrite files
* Applying patches, migrations, or codegen that updates repo-tracked files
* Side-effectful commands whose purpose is to carry out the plan ...

## PHASE 1 — Ground in the environment (explore first, ask second)
...
## PHASE 2 — Intent chat (what they actually want)
...
## PHASE 3 — Implementation chat (what/how we'll build)
...

## Finalization rule

Only output the final plan when it is decision complete and leaves no decisions
to the implementer.

When you present the official plan, wrap it in a `<proposed_plan>` block ...
```

这段 prompt 干了两件事：

第一件是划出界限，把所有动作分成「non-mutating」（读文件、search、跑测试）和「mutating」（编辑文件、跑 formatter、applying patch）两类，前者允许，后者禁止。

第二件是给一个 3-phase workflow，让模型按「探索代码库 -> 聊清意图 -> 聊清实现」的顺序推进，把最后的方案用 `<proposed_plan>...</proposed_plan>` 标签包起来输出，由 UI 解析作为最终的计划文档，请求用户审批。

到这里你可能觉得 codex 也讲清楚了规则，没什么问题。但这套约束只做在 prompt 层，工具层根本不做任何裁剪。

codex 的 agent 在 plan mode 下，手上还是握着 `shell`、`apply_patch` 这些会改文件的工具，模型如果想的话，完全可以调用。换句话说，模型要不要遵守「不能改文件」这条规则，全看它的自觉。

这就是 codex 的 plan mode 的局限：所有约束都赌在「模型听话」上。如果模型能力不够、出了幻觉、或者长对话里把 prompt 里那条规则给淡忘了，agent 就可能直接动你的文件。

Claude Code 实现 plan mode 不止靠 prompt，它在 prompt 之外又叠了好几层物理隔绝，让「不能改文件」这条规则不依赖模型的自觉。

## Claude Code plan mode 概览

在用户视角，切到 plan 模式后，Claude 不能用任何写工具，只能读代码、grep、glob 搜索。它把方案写到一个专属的 plan 文件里，最后请求你审批，你点同意之后它才回到普通工作模式开始动手。

支撑这套流程的几个工程手段如下：

- **注入约束**：用 system-reminder 把约束周期性塞进每一轮对话
- **拆分步骤**：用 5-phase workflow 把规划拆成有序步骤
- **物理外化**：留一个专属 plan 文件让模型迭代写
- **工具约束**：从工具调用层面限制 plan mode 中无法修改任何项目文件

下面逐个讲，每节都会引用 Claude Code 源码里的 prompt 原文，结合原文拆解设计动机。

### system-reminder 周期性注入约束

模型进入 plan 模式后要遵守一堆规则：不能编辑代码、不能跑 git commit、要把计划写到指定文件、最后要主动调 ExitPlanMode 工具请求用户审批等等。

这些规则怎么告诉模型？最朴素的做法是把规则写进 system prompt，但 system prompt 有两个问题。

第一，system prompt 在上下文的最开头，如果用户在 session 会话中途切换 mode 时，system prompt 已经定型了，再改一次意味着整段会话的 prompt cache 失效，成本很高。

第二，随着上下文追加，system prompt 离当前的对话越来越远，模型对它的注意力会衰减，关键规则容易被淡化。

Claude Code 的做法是不动 system prompt，而是每隔几轮往对话历史里追加一条 user 角色的消息，消息内容被 `<system-reminder>` 标签包起来，里面写清楚 plan 模式当前的约束。

[如何实现上下文压缩](https://labuladong.online/zh/ai-coding/claude-code/context-compaction/) 那篇讲的压缩指令也是用同一套 system-reminder 机制注入的。

下面是 Claude Code 在 plan 模式下注入的完整版提示原文：

```
Plan mode is active. The user indicated that they do not want you to execute yet -- you MUST NOT make any edits (with the exception of the plan file mentioned below), run any non-readonly tools (including changing configs or making commits), or otherwise make any changes to the system. This supercedes any other instructions you have received.

## Plan File Info:
No plan file exists yet. You should create your plan at {planFilePath} using the Write tool.
You should build your plan incrementally by writing to or editing this file. NOTE that this is the only file you are allowed to edit - other than this you are only allowed to take READ-ONLY actions.

## Plan Workflow
... (5-phase workflow 的完整内容，下一节专门讲)
```

第一段是硬约束声明，反复强调 read-only。最后那句 `This supercedes any other instructions you have received` 是关键，意思是这条约束的优先级高于 system prompt 和用户消息，防止用户在对话中诱导 Claude 越权。

第二段是 plan 文件的位置告知，告诉模型「唯一能写的就是这个文件」。第三段是 5-phase workflow，后面会详细分析。

除了上面这个完整版，注入用的还有一个精简版的 prompt，原文如下：

```
Plan mode still active (see full instructions earlier in conversation). Read-only except plan file ({planFilePath}). Follow 5-phase workflow. End turns with AskUserQuestion (for clarifications) or ExitPlanMode (for plan approval). Never ask about plan approval via text or AskUserQuestion.
```

精简版只是一句话状态确认：plan 模式还在生效、完整规则在前面看过、唯一能写的是哪个文件、回合要怎么结束。完整版则给模型一个重读规则的机会。

两种 prompt 的注入频率不一样：精简版每 5 轮 user 消息注入一次，完整版每 25 轮才注入一次。这套节流加分级的设计平衡了「让模型记得规则」和「不浪费上下文」两件事。

你可以记住一条经验：**system prompt 适合写不变的角色和约定，会话中临时切换的状态约束应该随消息动态注入**，同时调整注入的频率来控制 token 成本。

### 5 步 workflow 拆分规划步骤

约束告诉模型「不许做什么」之后，还得告诉它「该做什么」。

Claude Code 把规划任务拆成了 5 个 Phase，每个 Phase 都有明确的目标和要用的工具。下面是 5-phase workflow 的原文：

```
## Plan Workflow

### Phase 1: Initial Understanding
Goal: Gain a comprehensive understanding of the user's request by reading through code
and asking them questions. Critical: In this phase you should only use the Explore
subagent type.

1. Focus on understanding the user's request and the code associated with their request.
   Actively search for existing functions, utilities, and patterns that can be reused —
   avoid proposing new code when suitable implementations already exist.
2. Launch up to 3 Explore agents IN PARALLEL (single message, multiple tool calls) to
   efficiently explore the codebase.

### Phase 2: Design
Goal: Design an implementation approach.

Launch Plan agent(s) to design the implementation based on the user's intent and your
exploration results from Phase 1.
You can launch up to N agent(s) in parallel.

### Phase 3: Review
Goal: Review the plan(s) from Phase 2 and ensure alignment with the user's intentions.
1. Read the critical files identified by agents to deepen your understanding
2. Ensure that the plans align with the user's original request
3. Use AskUserQuestion to clarify any remaining questions with the user

### Phase 4: Final Plan
Goal: Write your final plan to the plan file (the only file you can edit).
- Begin with a Context section: explain why this change is being made
- Include only your recommended approach, not all alternatives
- Ensure that the plan file is concise enough to scan quickly, but detailed enough to execute effectively
- Include the paths of critical files to be modified
- Reference existing functions and utilities you found that should be reused
- Include a verification section describing how to test the changes end-to-end

### Phase 5: Call ExitPlanMode
At the very end of your turn, once you have asked the user questions and are happy
with your final plan file - you should always call ExitPlanMode to indicate to the user
that you are done planning.
This is critical - your turn should only end with either using the AskUserQuestion
tool OR calling ExitPlanMode. Do not stop unless it's for these 2 reasons.
```

一句话总结这 5 个 phase：

- **Phase 1 探索**：派 Explore 子 agent 并行去看代码库，最多 3 个并行
- **Phase 2 设计**：派 Plan 子 agent 基于探索结果设计方案
- **Phase 3 审视**：读关键文件确认方案对齐，有疑问用 AskUserQuestion 找用户问
- **Phase 4 落稿**：把方案写到 plan 文件，按 prompt 里列的几条要求写
- **Phase 5 提交**：调 ExitPlanMode 工具请求用户审批

为什么要这么拆？LLM 的一个普遍问题是容易把所有事情糊成一团做，边读代码、边设计、边写计划，结果哪一步都做得潦草。

Phase 化之后，模型在每一轮回复时知道自己处在哪个阶段、该用什么工具、要交付什么产物。

你可以注意 prompt 里的两处强制措辞：

- Phase 1 的 `Critical: In this phase you should only use the Explore subagent type`，强制模型不能跳过探索直接设计
- Phase 5 的 `your turn should only end with AskUserQuestion OR ExitPlanMode`，强制模型把 plan 提交出去和用户交互，而不是自己停下

整个 workflow 的设计可以总结成一条经验：**让 LLM 处理复杂任务时，prompt 里要把任务拆成阶段，每个阶段明确目标、明确工具、明确产物**，这样比让它自己「好好规划」要可靠得多。

### 唯一可写的 plan 文件

除了一个专属的 plan 文件，Plan 模式禁止模型修改任何其他文件。这个 plan 文件的名字是随机生成的三段式短语，格式是「形容词-动词ing-名词」，形如：

```
~/.claude/plans/bright-bouncing-aurora.md
```

为啥要写到文件？因为思考过程本身需要沉淀到文件才能迭代。

设想一下没有这个文件，模型只能在每轮回复里把整份计划重新讲一遍。改第三版的时候，模型得在上下文里翻回去找第二版自己写过什么，token 消耗大，关键信息还容易丢。

有了一个允许写的物理文件，模型就有了一块「草稿纸」。

第一次写出粗略骨架、第二次往里面填细节、第三次根据用户的 AskUserQuestion 反馈调整、第四次根据 Review 阶段读到的关键文件补具体路径。每次都是基于文件当前内容做增量编辑，不需要从零再写一遍，也不需要靠上下文的记忆来迭代。

而且，如果你聊到一半上下文满了触发 [自动压缩](https://labuladong.online/zh/ai-coding/claude-code/context-compaction/)，大量历史消息被摘要替代，但 plan 文件本身还在磁盘上，模型仍然能读到完整的最新版本。

### 子 agent 的工具限制

5-phase workflow 里多次提到「用 Explore 子 agent 探索」「用 Plan 子 agent 设计」。[Sub Agent：上下文管理的艺术](https://labuladong.online/zh/ai-coding/basics/sub-agent/) 那篇提过 Claude Code 内置的几类子 agent，其中 Explore 和 Plan 是只读的。

它们的「只读」是怎么强制的呢？答案是工具限制。

Plan 子 agent 在被启动时，所有可能改变项目状态的工具都被从可用工具列表里剔除了。

[给 Claude Code 发一句 Hi 会发生什么](https://labuladong.online/zh/ai-coding/claude-code/hi-request/) 介绍过，模型调用工具主要依赖一个可用工具列表（`tools` 数组）。

**所以只要把这些工具从可用工具列表里剔除，子 agent 就不知道这些工具的存在，也就不能调用这些工具了**。

而且 Anthropic API 层面规定了，模型请求调用的工具 `name` 必须存在于 request 中的 `tools` 数组里，否则直接报错，所以模型绝对无法调用不存在于可用工具列表的工具。

为什么要这么做？prompt 层的约束本质上是「软的」，模型理解错了、用户输入诱导了，都有概率让模型违背规则。但工具列表的约束是「硬的」，不让用的就绝对用不了。

除了工具集这层硬约束，Plan 子 agent 在 system prompt 里也再强调一遍 read-only。下面是原文片段：

```
=== CRITICAL: READ-ONLY MODE - NO FILE MODIFICATIONS ===
This is a READ-ONLY planning task. You are STRICTLY PROHIBITED from:
- Creating new files (no Write, touch, or file creation of any kind)
- Modifying existing files (no Edit operations)
- Deleting files (no rm or deletion)
- Moving or copying files (no mv or cp)
- Creating temporary files anywhere, including /tmp
- Using redirect operators (>, >>, |) or heredocs to write to files
- Running ANY commands that change system state

Your role is EXCLUSIVELY to explore the codebase and design implementation plans.
You do NOT have access to file editing tools - attempting to edit files will fail.
```

最后一句 `You do NOT have access to file editing tools - attempting to edit files will fail`，prompt 在明确告诉模型「工具根本不存在，调也调不到」。prompt 层和工具集层双重叠加，确保模型不会做出预期外的事。

这里可以总结一个原则：**对 LLM 行为的真正约束，必须做在工具层，不能只做在 prompt 层。Prompt 是引导，工具层的限制才是最可靠的**。

### plan 结果注入上下文

模型写完 plan 文件后调用 `ExitPlanMode` 工具触发用户审批弹窗。用户点同意后，Claude Code 把 plan 文件的完整内容作为 `ExitPlanMode` 这次工具调用的 tool_result 塞回上下文。

模型直接从这条消息读到「用户同意的内容是什么」，然后按这个计划开始实施，不需要靠自己回忆 5-phase 阶段产生的中间记录。

## 总结

Plan Mode 看起来是一个集成度很高的功能，但拆开看就是 4 个不复杂的工程手段：

- 用 system-reminder 把约束周期性注入 user 消息，避免改 system prompt
- 5 步 workflow 把规划拆成有序步骤，避免模型把所有事情糊成一团
- 留一个唯一可写的 plan 文件做模型的「草稿纸」，持久化计划结果
- 用工具层面的约束确保子 agent 不会乱改项目，read-only 不只是 prompt 层面的劝说而是强制约束

回头看 [给 Claude Code 发一句 Hi 会发生什么](https://labuladong.online/zh/ai-coding/claude-code/hi-request/)、[如何实现上下文压缩](https://labuladong.online/zh/ai-coding/claude-code/context-compaction/)、[Claude Code 自动记忆系统](https://labuladong.online/zh/ai-coding/claude-code/auto-memory/)、[Sub Agent：上下文管理的艺术](https://labuladong.online/zh/ai-coding/basics/sub-agent/)、[用 Hooks 给 Claude Code 加规矩](https://labuladong.online/zh/ai-coding/claude-code/hooks/)、[Claude Code 的权限检查是怎么实现的](https://labuladong.online/zh/ai-coding/claude-code/permission-check/) 这几篇，你会发现 Claude Code 真正强的地方不是某个单点设计，而是对 Agent 整体可靠性的优化，也就是我们说的 Harness Engineering，下篇文章介绍。
