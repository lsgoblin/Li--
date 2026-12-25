> 原文：[https://labuladong.online/zh/ai-coding/basics/harness-engineering/](https://labuladong.online/zh/ai-coding/basics/harness-engineering/)

# Harness Engineering 是什么

> 一句话总结 Agent 里除了模型本身，其余部分都叫 harness。它一方面用 prompt 给模型立规矩，另一方面在代码里设硬性限制，让 Agent 的行为更可靠。

正如我们在开篇 [LLM 和 Agent 的核心术语和原理](https://labuladong.online/zh/ai-coding/basics/llm-and-agent/) 所说：Agent 的本质就是围绕 LLM 模型接口的一套工程实现，社区给这套外围工程起了个名字，叫 **Harness Engineering**。

这篇文章就基于之前的 Claude Code 源码分析系列看看 Harness Engineering 的具体体现，最后再讲一下业内开发 Agent 的几条核心原则。

## Harness 是什么

[LLM 和 Agent 的核心术语和原理](https://labuladong.online/zh/ai-coding/basics/llm-and-agent/) 里讲过这个比喻：harness 原意是马具，模型像精力旺盛但容易跑偏的马，harness 是把它的能量约束在正确方向上的缰绳和马鞍。

那么 harness 到底是什么呢？一个最简洁的定义：If you're not the model, you're the harness.

**换句话说，除了底层 LLM 模型之外，都是 harness 的范畴**。因为只有 LLM 是那个概率模型，具有一定的不确定性，而 Agent 是调用 LLM 模型的一套程序代码。

既然是代码，那就是固定的、可靠的，我们需要用可靠的代码逻辑，来约束 LLM 的概率性行为，让 Agent 的行为尽量可靠、可预测，这样才能更准确地完成任务。

目前业界已经达成共识：**一个普通模型配上好的 harness，能赢过一个强模型配差的 harness**。

如果你看过之前讲解 Claude Code / Codex 底层原理的教程，那么你已经接触过 harness 工程了，其实就是 Prompt 层面的约束 + 代码（工具）层面的约束。

**Prompt 层面的约束属于软约束**，比如你在 System Prompt 里强调：XX 命令属于危险命令，执行前需要先请用户确认。

好一些的模型大概率会遵守 Prompt 的约束，差一些的模型可能容易忘记 Prompt 的约束，但无论如何，我们都不要忘记 LLM 本质是个概率模型，再强的模型也有概率会忘记 Prompt，所以我们说 Prompt 约束是软的，只能靠模型自觉遵守。

**代码层面的约束属于硬约束**，比如你可以在 `Write` 这个写入工具的代码中添加校验逻辑：当处于 Plan mode 时，不允许写入除了计划文档之外的任何文件，如果尝试写入，直接报错拒绝。

这样模型在 plan mode 中就只能写入计划文档，不可能修改其他项目文件了。这个是硬约束，模型无论如何都突破不了的。

带着 Harness 的视角，回头看我们之前拆解 Claude Code 内部机制的那些文章，你会发现每一篇讲的原理都有 Harness 的身影：

[System Prompt 应该怎么写](https://labuladong.online/zh/ai-coding/claude-code/system-prompt/) 讲的是 Claude Code 的 system prompt，用自然语言给模型立规矩：什么算危险操作、什么时候该停下来问用户、哪些事情不能偷懒。

[权限检查是怎么实现的](https://labuladong.online/zh/ai-coding/claude-code/permission-check/) 是硬约束：模型想调用的每个工具，都得先过 PreToolUse hook、permissions 规则、工具内部自检这三道代码关卡，任何一步被拦下就调用失败。

[Plan Mode 是怎么实现的](https://labuladong.online/zh/ai-coding/claude-code/plan-mode/) 则是软硬两手一起上：软的一面是每隔几轮对话注入一次  system-reminder 规则，提醒模型只能读不能改；硬的一面是给 Write、Edit 工具加了校验，仅允许修改 plan 文件。

[如何实现上下文压缩](https://labuladong.online/zh/ai-coding/claude-code/context-compaction/) 也是软硬结合：软的一面是总结 prompt 要求模型只输出结构化摘要，还专门写了一句 `Do NOT call any tools`；硬的一面是代码里加了真正的拦截，哪怕模型无视 prompt 强行调工具，调用也会被直接拒绝、整次压缩失败。

[Claude Code 自动记忆系统](https://labuladong.online/zh/ai-coding/claude-code/auto-memory/) 则几乎是纯软约束：靠 system prompt 规定哪些该记、哪些不该记、记成什么格式，模型用平时改代码的那个 Write 工具直接把记忆写成文件，并没有专门的工具校验拦着——记忆这种低风险场景，软约束就够用了。

[/goal 命令：给 Agent 设定目标](https://labuladong.online/zh/ai-coding/claude-code/goal-command/) 则换了个思路：它不去约束模型本身，而是引入一个利益不相关的第三方评判器，主 agent 想收工时先让评判器检查目标有没有真达成、输出一个评估结果。用第三方监督代替模型自评，同样是提高 agent 可靠性的一种 harness 手段。

把这几篇放到一起看，Harness 工程贯穿了 Claude Code 的每个功能，既有 Prompt 层面的软约束，又有代码层面的硬约束，这是工业级 Agent 可靠性的保障。

## Long-Running Agent

所谓 Long-Running Agent 就是让 Agent 有能力长时间运行，去解决一个非常复杂的问题。

这除了对模型本身的能力要求高，对 Agent 层面的 Harness 要求也非常高。

最简单的，长时间运行必然要经历很成百上千次上下文压缩，每次压缩难免会丢失一些细节，那么如何保证在多次压缩之后 Agent 依然能不忘初心，朝着目标努力，这就是一个难点。

另外，对于复杂的系统开发，很可能牵一发动全身，Agent 在开发过程中很可能为了修复一个问题而引出新的问题，如何尽快发现问题并准确地回滚，这都属于 Harness 的范畴。

Anthropic 在 2025 年 11 月发的 [Effective Harnesses for Long-Running Agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) 是这个领域的关键参考文章。

文章里跑了一个实验：让 agent 独立把一个 claude.ai 风格的 chat app 写出来，跨多个会话，花了好几小时。

这种长时间任务的 agent 暴露出两类典型崩溃。

第一类，**一次性想做完**。模型试图一口气把整个 app 写出来，结果上下文跑满，下一个会话面对一堆半成品，不知道哪些做完了、哪些还在写。

第二类，**误判完成**。新会话起来看了眼现有代码，觉得「好像差不多了」就提前宣布任务完成。但功能其实根本没跑通，模型只是用 unit test 或者 curl 自查了一下就觉得没问题。

文章的解决方案是把长跑任务拆成两个角色。

**初始化 agent** 只在第一次会话跑一次，为后续工作铺路：

- 写一个 `init.sh` 启动脚本，让后续 agent 知道怎么把开发环境跑起来
- 把用户那 1~4 句的初始需求扩成一份详细的 feature list 文件，用 JSON 格式存（不是 Markdown，因为模型对 JSON 文件改得更慎重，不容易乱改）
- 建一个初始 git commit 做基线
- 建一个 `claude-progress.txt` 用来累积每次会话的工作日志

**循环 agent** 是后续会话每次都跑的那个角色，每次进来都按同一套流程走：

1. 跑 `pwd` 看自己在哪个目录
2. 读 git log 和 progress 文件了解前面会话做了什么
3. 读 feature list，挑一条优先级最高、还没完成的功能
4. 实现这条功能，然后用 MCP 工具启动浏览器，像真用户一样点页面、截图验证
5. 跑测试、提 git commit、把进度更新进 progress 文件
6. 结束这一轮，等下一次唤醒

这套设计里有几个细节值得注意：

**每次只挑一条功能做**。这条规则直接消灭了第一类崩溃，模型不再有机会去尝试一口气做完。

这条原则也是我们用 AI 开发时的技巧：不要把所有问题都甩给 AI 企图让他一次搞定，而是要先拆分成目标明确的小任务，让他逐个开发和测试。

**git 当断点工具**。每条功能做完就 commit，做坏了就 revert，模型不需要靠记忆维护「上次写到哪里」，文件系统加 git history 就是它的工作状态。

我现在的习惯是，每写完一个功能，就让 AI 帮忙 commit 一轮，在 commit message 里面记录本次改动的背景摘要，这样以后如果出问题也好理解背景，决定如何修复。

**端到端验证**。Claude 有一个常见问题：写完代码自己 curl 一下 API 就觉得功能通了，要靠 prompt 明确要求它用浏览器自动化工具像真用户那样操作页面，才能避免误判。

整套方案没有用什么花哨的模型微调，全是文件系统、git 这些朴素的工程手段叠在一起，但它确实把「让 agent 连续跑几小时」这个问题解决了。

## Harness 设计模式

除了 Anthropic 官方的实践，业内这一两年还沉淀出了几条更普适的设计原则，开发 Agent 系统时可以参考。

### Hooks 的使用原则

[Hooks](https://labuladong.online/zh/ai-coding/claude-code/hooks/) 是 harness 里的关键一环。每次工具调用前、文件编辑后、git commit 前都可以添加一个 Hook 做检查。

比如编辑后跑 typecheck，通过就静默放过，失败就把错误信息追加到上下文让 agent 自己看、自己修。

对于使用 Hook 的原则，社区有句话总结的很好：**success is silent, only failures produce verbose output**。成功的时候不说话，只有失败的时候才输出详细信息。

这条哲学背后的思路是：Hook 是用来给 agent 提供反馈的，不是用来打断它的。

只有失败时才出声，agent 就能自己进入「修错」循环；如果钩子在成功路径上也输出信息，反而会污染上下文、浪费 token。

### Planner / Generator / Evaluator 分离

Anthropic 2026 年 3 月的 [Harness Design for Long-Running Application Development](https://www.anthropic.com/engineering/harness-design-long-running-apps) 拆解了一个全栈开发 harness。

他们用了三个分工不同的 agent：

- Planner：把用户的描述扩成完整的产品规格
- Generator：基于规格实际写代码
- Evaluator：用 Playwright 点页面、看效果，给生成结果打分

为什么要分三个 agent？因为同一个模型自己写完代码自己评分，几乎肯定会高估自己的工作（文章原话是 'confidently praising the work—even when quality is obviously mediocre'）。

把评分这件事交给一个独立的 agent 来做，效果会好很多。

文章里还有一组数据对比：单个 agent 一气呵成做一个复古游戏制作器，花了 20 分钟、9 美元，但产出是坏的；上了完整 harness 之后，花了 6 小时、200 美元，产出是能用的。

**所以 Harness 不是免费午餐，它会消耗更多 token，但换来的是稳定性和可用性**。

### 工具集要克制

10 个目标明确的工具比 50 个功能重叠的工具好用。

[给 Claude Code 发一句 Hi 会发生什么](https://labuladong.online/zh/ai-coding/claude-code/hi-request/) 里我们抓过包：每个工具的名字、参数 schema 都得跟着请求体发给模型。

工具越多，上下文里塞的工具描述就越多，模型选起来反而越没重点。这也是 Claude Code 把绝大多数工具改成 deferred tools、让 `ToolSearch` 按需加载的原因。

同理，每条工具描述都会进 prompt，所以工具描述应该当作 prompt 来写：精炼、目标明确、不留歧义。

## Harness 会随模型进步过时

Harness 规则不是越多越好。每一条 harness 都编码了一个「模型不能自己搞定」的假设，但模型一升级，这个假设可能就过时了。

Anthropic 自己举过一个例子，Claude Sonnet 4.5 上线时大家发现一个问题：模型在快接近上下文上限时会变得焦虑（context anxiety），开始草草收尾，给个不太靠谱的总结就停手。

为了应对这个问题，harness 这边加了一套上下文重置 + 结构化交接的机制。

到了 Claude Opus 4.6，这个焦虑问题被大幅缓解，于是那套上下文重置机制变成了死代码。它当初是为了弥补一个具体的模型缺陷，模型补上了，它也就不需要了。

我作为 Claude Code 的早期用户，也会发现一些 Harness 工程的变化。

比如早期的 Claude Code 单独实现了一个 `Search` 工具用来搜索文件、代码。这个工具底层使用的其实还是 `grep` 这种 bash 命令，但是会做一些额外的工作，比如自动截断太长的结果避免浪费 token、对某些特殊字符进行转义等等。

这些工作看起来虽然是 Harness 的一部分，但它的底层原因是：模型本身不够强，无法自主写出高效、准确的 `grep` 命令，所以才需要在工具层这里做一个代理，替模型处理一些细节。

随着新模型的推出，在后来的 Claude Code 版本中，这个 `Search` 工具就被移除了。这说明模型在训练阶段可能对 shell 命令的使用做了额外的加强，让它能够考虑到转义、过滤无效输出、截断过长输出等情况。此时这个单独的 `Search` 工具就没有必要了。

上面的现象可以概括成一句话：**Harness 不会消亡，只会迁移**。

一个 harness 模式会因为模型能力的进化而变得冗余，但随着新模型的能力提升，又会冒出新的 harness 需求。比如多 agent 协同的内存策略、对 UI 质量的自动评估，都是上一代 harness 工程不需要考虑的东西。

所以别提前做 harness，在没看到具体失败之前就预设模型某方面会出问题，往往是过度工程。当模型证明你猜错了，这些代码就成了纯负担，反过来还会污染上下文。

另外，harness 其实是一套需要持续维护的系统，每过几个月就该重新审视一遍：哪些钩子还在拦真实问题，哪些规则在拦根本不会再发生的问题。这个过程要持续做，不是写一次就放着不管。

最后，回到工程实践，如果你正在做一个 agent 产品，下面这几条经验值得记下来。

**先把基础设施做对**。文件系统、git、Bash、沙箱，这四样东西看起来朴素，但 Claude Code 这类工业级 agent 大多数能力都建在它们之上。能用 shell 拼几条命令解决的事情，不必每件都封装成专有工具。

**先用 prompt 引导，再用工具集硬约束**。prompt 层是软约束，模型有概率违背；但从可用工具列表里直接砍掉某个工具就是硬约束，模型怎么努力都调不到。Prompt 的引导 + 工具层的限制才是最可靠的。

**反馈优于审查**。比起在工具调用前做大量审批，让工具调用之后跑一个钩子、把错误信息追加到上下文、让模型自己迭代修正，整体体验更好，对模型的干扰也小。

**别把 harness 当成永久解**。每隔一段时间回头审一下：你写的钩子、规则、约束，是不是还在挡真实发生的问题？如果模型已经学会了不踩这个坑，那条规则就该删掉。
