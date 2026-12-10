> 原文：[https://labuladong.online/zh/ai-coding/codex/auto-memory/](https://labuladong.online/zh/ai-coding/codex/auto-memory/)

# Codex 自动记忆系统

> 一句话总结 Codex 主要在会话结束后，由后台把这次做过的事整理成可以复用的经验，新记忆要等之后的新会话才生效。Claude Code 则是在聊天时随手就记，你说的偏好马上就能生效。

[Claude Code 的记忆系统](https://labuladong.online/zh/ai-coding/claude-code/auto-memory/) 拆完了 Claude Code 的做法，这一篇接着看 Codex 怎么做同一件事。

两边都是给 LLM 加一层持久记忆，但在「什么时候写、谁来写、怎么读」这几个关键问题上，Codex 和 Claude Code 做了很不一样的取舍。本文一边讲 Codex 的实现，一边把两套方案放一起对照。

Codex 的记忆系统**默认是关闭的**，目前还处于实验阶段，要用得先编辑 `~/.codex/config.toml` 手动开启：

```
[features]
memories = true
```

推荐用改配置文件的方式开启，因为 Desktop 客户端、CLI、VSCode 插件等所有 Codex 入口共用同一份 `config.toml`，改一次全部生效。

## 关掉会话之后才「复盘」

Claude Code 是在主对话里实时写记忆：你说一句话它觉得值得记，当下就把 markdown 文件写进 memory 目录，下一条消息就能用上。

Codex 走的是另一条路。**主对话里默认不动记忆文件**，等你关掉当前会话、下次启动 Codex 时，它才会在后台跑一套「复盘流程」，把上次对话里值得记的内容提炼出来存盘。源码里把这套流程叫做 `pipeline`，本文统称**记忆总结流程**，分两步：

1. **先提炼**：用一个小模型（目前是 `gpt-5.4-mini`）把单次会话从头到尾过一遍，挑出值得记的经验
2. **再归档**：用一个更强的模型（目前是 `gpt-5.4`）把这些新经验整合到统一的记忆文件里

整套流程在后台静默执行，从用户视角看完全无感。

这里先说一个名词：Codex 把每次对话的完整过程叫一个 **rollout**，会实时写到一个 `.jsonl` 文件里，按时间顺序记录用户消息、模型回复、工具调用等所有事件，像一段对话的回放录像。之所以不叫我们习惯的 session，大概是因为一个主会话里可能创建若干拥有独立对话历史的 [Sub Agent](https://labuladong.online/zh/ai-coding/basics/sub-agent/)。后面统一用 rollout 这个叫法，方便对照源码。

## 记忆都存了什么

Codex 用的是**全局记忆**，所有会话共用 `~/.codex/memories/` 这一个目录。这是和 Claude Code 第一个明显的差别：Claude Code 是按项目隔离的，每个项目各有一份 memory。

全局共享的好处是「换项目也带得走」，缺点是项目之间偏好可能冲突，所以每条记忆都会带上「这段经验是从哪个项目目录产生的」这种元信息，模型读的时候自己过滤。

目录长这样：

```
~/.codex/memories/
├── memory_summary.md      # 全局摘要，每次启动新会话时自动塞给模型看
├── MEMORY.md              # 按任务组织的记忆手册，模型用关键词检索
├── raw_memories.md        # 后台流程整理前的原始记忆汇总
├── rollout_summaries/     # 每条 rollout 对应一个 .md 详细复盘
├── extensions/
│   └── ad_hoc/notes/      # 用户当场说「记一下」时主模型写的临时笔记
└── .git/                  # git 仓库，用来检测两次后台流程之间记忆有没有变化
```

按作用分三组：

- **每次启动就注入给模型的**：`memory_summary.md`，一份高度压缩的全局摘要（不超过 5000 token），新会话启动时直接塞进上下文，模型每轮对话都看得到。
- **对话中按需翻阅的**：`MEMORY.md`（按任务组织的记忆手册，带索引和经验总结）和 `rollout_summaries/`（每次会话的详细复盘）。模型觉得当前任务需要更多细节时，自己主动去翻。
- **后台流程的中间产物**：`raw_memories.md` 是整理前的原始记忆；`extensions/ad_hoc/notes/` 是用户当场说「记一下」时主模型写的临时笔记；`.git/` 把整个目录变成一个 git 仓库，后台流程靠它检测变化。

下面挨个看三份关键文件。

### memory_summary.md：全局摘要

直接看例子：

```
## 用户偏好
- 提交代码前必须先运行 `pnpm test:run`
- 修改完不要自己 push，等用户确认

## 常用项目
- my-app（Next.js）：测试 `pnpm test:run`，session 配置在 `src/lib/auth.ts`
- api-server（Express）：部署 `pnpm deploy:prod`，日志在 `/var/log/app.log`

## 近期工作
- 修复了 session 过期 bug（2026-05-10）
- 接入了 Stripe 支付流程（2026-04-22）
```

这个文件记录用户的固定偏好、常用项目的关键信息、最近做过的几件事。模型每次启动看到这一页，就有了对这个用户的基本印象，类似 Claude Code 的全局 `CLAUDE.md` 文件。

### MEMORY.md：按任务组织的记忆手册

这份文件比摘要复杂得多。它不是一份扁平的链接清单，而是按「**任务组（Task Group）**」组织：每个项目对应一个 Task Group，下面挂多个具体任务（Task），每个 Task 记录「这个任务对应哪份详细复盘、用什么关键词能搜到」。

所有 Task 列完之后，再统一聚合「用户偏好 / 可复用知识 / 踩过的坑」三段经验性总结。

实际文件长这样：

```
# Task Group: my-app 鉴权与计费维护

scope: 维护 my-app（Next.js）项目的登录鉴权和 Stripe 计费相关任务
applies_to: cwd=/Users/alice/projects/my-app; reuse_rule=该 cwd 下的鉴权/支付改动可复用

## Task 1: 修复登录后 session 意外失效

### rollout_summary_files

- rollout_summaries/2026-05-10T14-30-00-A1b2-fix-session-expiry.md (cwd=/Users/alice/projects/my-app, updated_at=2026-05-10T14:30:00Z, thread_id=th_01H...)

### keywords

- session, JWT, next-auth, maxAge, src/lib/auth.ts

## Task 2: 接入 Stripe 支付

### rollout_summary_files

- rollout_summaries/2026-04-22T10-00-00-C3d4-stripe-integration.md (cwd=/Users/alice/projects/my-app, updated_at=2026-04-22T10:00:00Z, thread_id=th_01J...)

### keywords

- stripe, webhooks, constructEvent, payment_intent, 验签

## User preferences

- 用户要求提交前必须先跑 `pnpm test:run` [Task 1][Task 2]
- 修改完不要自动 push，等用户确认 [Task 1][Task 2]

## Reusable knowledge

- session 配置在 `src/lib/auth.ts`，不在 `next.config.ts`；maxAge 单位是毫秒 [Task 1]
- Stripe webhook 用 `stripe.webhooks.constructEvent` 验签，本地测试用 `stripe trigger payment_intent.succeeded` [Task 2]

## Failures and how to do differently

- symptom: 把 maxAge 改成秒导致 token 一秒就过期 -> cause: 单位混淆 -> fix: 保持毫秒 [Task 1]
```

几个字段说明：

- `applies_to` 用 `cwd=...; reuse_rule=...` 这种紧凑写法标记「这组记忆适用哪个项目目录、什么情况下能复用」。因为 Codex 的记忆是全局共享的，模型查询时会先看它判断当前任务匹不匹配。
- `rollout_summary_files` 是一个列表，同一个 Task 跨多次会话反复处理时，会在这里累积多条复盘路径。
- 经验总结后面的 `[Task 1][Task 2]` 是溯源标记，告诉读者这条经验是从哪几个任务里抽出来的。

模型查询时，先用关键词匹配 Task 块，命中后顺着 `rollout_summary_files` 找到对应的详细复盘文件。

### raw_memory 和 rollout_summary

Phase 1 从每次会话里提炼出两份产物：

- **`raw_memory`**（精炼要点）：结构化的经验卡片，带 YAML 元信息（关键词、项目目录、任务结果）。Phase 2 会把它整合进 `MEMORY.md`。
- **`rollout_summary`**（详细复盘）：保留完整的工作步骤和证据链，存到 `rollout_summaries/` 目录，供未来 agent 需要回看细节时翻阅。

两者格式类似，都按 Task 块组织，都记录用户偏好、可复用知识、踩过的坑。区别是 `raw_memory` 更紧凑（只提取要点），`rollout_summary` 更详细（保留关键步骤和验证证据）。下面是一份 `raw_memory` 的示例：

```
---
description: 修复登录后随机跳回登录页，原因是 JWT maxAge 单位配置错误
task: fix-session-expiry-bug
task_outcome: success
cwd: /Users/alice/projects/my-app
keywords: session, JWT, next-auth, maxAge, token
---

### Task 1: 定位 session 意外失效的原因

Preference signals:
- 提交前用户要求先跑 `pnpm test:run`

Reusable knowledge:
- session 配置在 `src/lib/auth.ts`，不在 `next.config.ts`
- maxAge 单位是毫秒，不是秒

Failures:
- 第一次把 maxAge 改成秒导致 token 一秒就过期

References:
- [1] src/lib/auth.ts:42 — maxAge 字段
```

可以看出，**Codex 记忆的粒度是「任务」级别**：不只记偏好，还保留「为什么这么做」「踩过什么坑」「具体在哪行代码」。这和 Claude Code 强制的「Rule + Why + How to apply」三段式思路一致，光记「是什么」不够，还得记下推理过程，模型下次才能在边界 case 里自己判断。

## 后台总结流程

前面提过流程分两步，Codex 源码里管第一步叫 **Phase 1**（提炼），第二步叫 **Phase 2**（归档）：

<svg aria-roledescription="flowchart-v2" class="flowchart" id="mermaid-1-1791014766238" role="graphics-document document" style="max-width: 543.21484375px;" viewbox="0 0 543.21484375 1581.46875" width="100%" xmlns="http://www.w3.org/2000/svg"><g><marker class="marker flowchart-v2" id="mermaid-1-1791014766238_flowchart-v2-pointEnd" markerheight="8" markerunits="userSpaceOnUse" markerwidth="8" orient="auto" refx="5" refy="5" viewbox="0 0 10 10"><path class="arrowMarkerPath" d="M 0 0 L 10 5 L 0 10 z" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker class="marker flowchart-v2" id="mermaid-1-1791014766238_flowchart-v2-pointStart" markerheight="8" markerunits="userSpaceOnUse" markerwidth="8" orient="auto" refx="4.5" refy="5" viewbox="0 0 10 10"><path class="arrowMarkerPath" d="M 0 5 L 10 10 L 10 0 z" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker class="marker flowchart-v2" id="mermaid-1-1791014766238_flowchart-v2-circleEnd" markerheight="11" markerunits="userSpaceOnUse" markerwidth="11" orient="auto" refx="11" refy="5" viewbox="0 0 10 10"><circle class="arrowMarkerPath" cx="5" cy="5" r="5" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker class="marker flowchart-v2" id="mermaid-1-1791014766238_flowchart-v2-circleStart" markerheight="11" markerunits="userSpaceOnUse" markerwidth="11" orient="auto" refx="-1" refy="5" viewbox="0 0 10 10"><circle class="arrowMarkerPath" cx="5" cy="5" r="5" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker class="marker cross flowchart-v2" id="mermaid-1-1791014766238_flowchart-v2-crossEnd" markerheight="11" markerunits="userSpaceOnUse" markerwidth="11" orient="auto" refx="12" refy="5.2" viewbox="0 0 11 11"><path class="arrowMarkerPath" d="M 1,1 l 9,9 M 10,1 l -9,9" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker class="marker cross flowchart-v2" id="mermaid-1-1791014766238_flowchart-v2-crossStart" markerheight="11" markerunits="userSpaceOnUse" markerwidth="11" orient="auto" refx="-1" refy="5.2" viewbox="0 0 11 11"><path class="arrowMarkerPath" d="M 1,1 l 9,9 M 10,1 l -9,9" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M177.426,62L177.426,66.167C177.426,70.333,177.426,78.667,177.426,86.333C177.426,94,177.426,101,177.426,104.5L177.426,108" data-edge="true" data-et="edge" data-id="L_A_D_0" data-points="W3sieCI6MTc3LjQyNTc4MTI1LCJ5Ijo2Mn0seyJ4IjoxNzcuNDI1NzgxMjUsInkiOjg3fSx7IngiOjE3Ny40MjU3ODEyNSwieSI6MTEyfV0=" id="L_A_D_0" marker-end="url(#mermaid-1-1791014766238_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M177.426,190L177.426,194.167C177.426,198.333,177.426,206.667,177.426,214.333C177.426,222,177.426,229,177.426,232.5L177.426,236" data-edge="true" data-et="edge" data-id="L_D_E_0" data-points="W3sieCI6MTc3LjQyNTc4MTI1LCJ5IjoxOTB9LHsieCI6MTc3LjQyNTc4MTI1LCJ5IjoyMTV9LHsieCI6MTc3LjQyNTc4MTI1LCJ5IjoyNDB9XQ==" id="L_D_E_0" marker-end="url(#mermaid-1-1791014766238_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M177.426,318L177.426,322.167C177.426,326.333,177.426,334.667,177.426,342.333C177.426,350,177.426,357,177.426,360.5L177.426,364" data-edge="true" data-et="edge" data-id="L_E_F_0" data-points="W3sieCI6MTc3LjQyNTc4MTI1LCJ5IjozMTh9LHsieCI6MTc3LjQyNTc4MTI1LCJ5IjozNDN9LHsieCI6MTc3LjQyNTc4MTI1LCJ5IjozNjh9XQ==" id="L_E_F_0" marker-end="url(#mermaid-1-1791014766238_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M177.426,422L177.426,426.167C177.426,430.333,177.426,438.667,177.426,446.333C177.426,454,177.426,461,177.426,464.5L177.426,468" data-edge="true" data-et="edge" data-id="L_F_G_0" data-points="W3sieCI6MTc3LjQyNTc4MTI1LCJ5Ijo0MjJ9LHsieCI6MTc3LjQyNTc4MTI1LCJ5Ijo0NDd9LHsieCI6MTc3LjQyNTc4MTI1LCJ5Ijo0NzJ9XQ==" id="L_F_G_0" marker-end="url(#mermaid-1-1791014766238_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M140.75,585.059L128.959,597.338C117.167,609.617,93.583,634.176,81.792,655.955C70,677.734,70,696.734,70,706.234L70,715.734" data-edge="true" data-et="edge" data-id="L_G_H_0" data-points="W3sieCI6MTQwLjc1MDM0MTI5ODQ5NTcsInkiOjU4NS4wNTg5MzUwNDg0OTU4fSx7IngiOjcwLCJ5Ijo2NTguNzM0Mzc1fSx7IngiOjcwLCJ5Ijo3MTkuNzM0Mzc1fV0=" id="L_G_H_0" marker-end="url(#mermaid-1-1791014766238_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M214.101,585.059L225.893,597.338C237.685,609.617,261.268,634.176,273.06,651.955C284.852,669.734,284.852,680.734,284.852,686.234L284.852,691.734" data-edge="true" data-et="edge" data-id="L_G_I_0" data-points="W3sieCI6MjE0LjEwMTIyMTIwMTUwNDMsInkiOjU4NS4wNTg5MzUwNDg0OTU4fSx7IngiOjI4NC44NTE1NjI1LCJ5Ijo2NTguNzM0Mzc1fSx7IngiOjI4NC44NTE1NjI1LCJ5Ijo2OTUuNzM0Mzc1fV0=" id="L_G_I_0" marker-end="url(#mermaid-1-1791014766238_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M284.852,797.734L284.852,801.901C284.852,806.068,284.852,814.401,284.852,822.068C284.852,829.734,284.852,836.734,284.852,840.234L284.852,843.734" data-edge="true" data-et="edge" data-id="L_I_J_0" data-points="W3sieCI6Mjg0Ljg1MTU2MjUsInkiOjc5Ny43MzQzNzV9LHsieCI6Mjg0Ljg1MTU2MjUsInkiOjgyMi43MzQzNzV9LHsieCI6Mjg0Ljg1MTU2MjUsInkiOjg0Ny43MzQzNzV9XQ==" id="L_I_J_0" marker-end="url(#mermaid-1-1791014766238_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M284.852,925.734L284.852,929.901C284.852,934.068,284.852,942.401,284.852,950.068C284.852,957.734,284.852,964.734,284.852,968.234L284.852,971.734" data-edge="true" data-et="edge" data-id="L_J_K_0" data-points="W3sieCI6Mjg0Ljg1MTU2MjUsInkiOjkyNS43MzQzNzV9LHsieCI6Mjg0Ljg1MTU2MjUsInkiOjk1MC43MzQzNzV9LHsieCI6Mjg0Ljg1MTU2MjUsInkiOjk3NS43MzQzNzV9XQ==" id="L_J_K_0" marker-end="url(#mermaid-1-1791014766238_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M284.852,1053.734L284.852,1057.901C284.852,1062.068,284.852,1070.401,284.852,1078.068C284.852,1085.734,284.852,1092.734,284.852,1096.234L284.852,1099.734" data-edge="true" data-et="edge" data-id="L_K_L_0" data-points="W3sieCI6Mjg0Ljg1MTU2MjUsInkiOjEwNTMuNzM0Mzc1fSx7IngiOjI4NC44NTE1NjI1LCJ5IjoxMDc4LjczNDM3NX0seyJ4IjoyODQuODUxNTYyNSwieSI6MTEwMy43MzQzNzV9XQ==" id="L_K_L_0" marker-end="url(#mermaid-1-1791014766238_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M241.11,1225.727L226.065,1239.184C211.02,1252.641,180.93,1279.555,165.885,1302.512C150.84,1325.469,150.84,1344.469,150.84,1353.969L150.84,1363.469" data-edge="true" data-et="edge" data-id="L_L_M_0" data-points="W3sieCI6MjQxLjEwOTU1MDI1OTI1ODcsInkiOjEyMjUuNzI2NzM3NzU5MjU4Nn0seyJ4IjoxNTAuODM5ODQzNzUsInkiOjEzMDYuNDY4NzV9LHsieCI6MTUwLjgzOTg0Mzc1LCJ5IjoxMzY3LjQ2ODc1fV0=" id="L_L_M_0" marker-end="url(#mermaid-1-1791014766238_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M328.594,1225.727L343.639,1239.184C358.683,1252.641,388.773,1279.555,403.818,1298.512C418.863,1317.469,418.863,1328.469,418.863,1333.969L418.863,1339.469" data-edge="true" data-et="edge" data-id="L_L_N_0" data-points="W3sieCI6MzI4LjU5MzU3NDc0MDc0MTMsInkiOjEyMjUuNzI2NzM3NzU5MjU4Nn0seyJ4Ijo0MTguODYzMjgxMjUsInkiOjEzMDYuNDY4NzV9LHsieCI6NDE4Ljg2MzI4MTI1LCJ5IjoxMzQzLjQ2ODc1fV0=" id="L_L_N_0" marker-end="url(#mermaid-1-1791014766238_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M418.863,1445.469L418.863,1449.635C418.863,1453.802,418.863,1462.135,418.863,1469.802C418.863,1477.469,418.863,1484.469,418.863,1487.969L418.863,1491.469" data-edge="true" data-et="edge" data-id="L_N_O_0" data-points="W3sieCI6NDE4Ljg2MzI4MTI1LCJ5IjoxNDQ1LjQ2ODc1fSx7IngiOjQxOC44NjMyODEyNSwieSI6MTQ3MC40Njg3NX0seyJ4Ijo0MTguODYzMjgxMjUsInkiOjE0OTUuNDY4NzV9XQ==" id="L_N_O_0" marker-end="url(#mermaid-1-1791014766238_flowchart-v2-pointEnd)" style=";"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_D_0" transform="translate(0, 0)"><foreignobject height="0" width="0"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"></span></div></foreignobject></g></g><g class="edgeLabel"><g class="label" data-id="L_D_E_0" transform="translate(0, 0)"><foreignobject height="0" width="0"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"></span></div></foreignobject></g></g><g class="edgeLabel"><g class="label" data-id="L_E_F_0" transform="translate(0, 0)"><foreignobject height="0" width="0"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"></span></div></foreignobject></g></g><g class="edgeLabel"><g class="label" data-id="L_F_G_0" transform="translate(0, 0)"><foreignobject height="0" width="0"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"></span></div></foreignobject></g></g><g class="edgeLabel" transform="translate(70, 658.734375)"><g class="label" data-id="L_G_H_0" transform="translate(-8, -12)"><foreignobject height="24" width="16"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"><p>否</p></span></div></foreignobject></g></g><g class="edgeLabel" transform="translate(284.8515625, 658.734375)"><g class="label" data-id="L_G_I_0" transform="translate(-8, -12)"><foreignobject height="24" width="16"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"><p>是</p></span></div></foreignobject></g></g><g class="edgeLabel"><g class="label" data-id="L_I_J_0" transform="translate(0, 0)"><foreignobject height="0" width="0"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"></span></div></foreignobject></g></g><g class="edgeLabel"><g class="label" data-id="L_J_K_0" transform="translate(0, 0)"><foreignobject height="0" width="0"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"></span></div></foreignobject></g></g><g class="edgeLabel"><g class="label" data-id="L_K_L_0" transform="translate(0, 0)"><foreignobject height="0" width="0"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"></span></div></foreignobject></g></g><g class="edgeLabel" transform="translate(150.83984375, 1306.46875)"><g class="label" data-id="L_L_M_0" transform="translate(-16, -12)"><foreignobject height="24" width="32"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"><p>没变</p></span></div></foreignobject></g></g><g class="edgeLabel" transform="translate(418.86328125, 1306.46875)"><g class="label" data-id="L_L_N_0" transform="translate(-16, -12)"><foreignobject height="24" width="32"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"><p>变了</p></span></div></foreignobject></g></g><g class="edgeLabel"><g class="label" data-id="L_N_O_0" transform="translate(0, 0)"><foreignobject height="0" width="0"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"></span></div></foreignobject></g></g></g><g class="nodes"><g class="node default" id="flowchart-A-0" transform="translate(177.42578125, 35)"><rect class="basic label-container" height="54" style="" width="140" x="-70" y="-27"></rect><g class="label" style="" transform="translate(-40, -12)"><rect></rect><foreignobject height="24" width="80"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>开启新会话</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-D-1" transform="translate(177.42578125, 151)"><rect class="basic label-container" height="78" style="" width="215.09375" x="-107.546875" y="-39"></rect><g class="label" style="" transform="translate(-77.546875, -24)"><rect></rect><foreignobject height="48" width="155.09375"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>Phase 1（提炼经验）<br/>小模型,低推理深度</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-E-3" transform="translate(177.42578125, 279)"><rect class="basic label-container" height="78" style="" width="172" x="-86" y="-39"></rect><g class="label" style="" transform="translate(-56, -24)"><rect></rect><foreignobject height="48" width="112"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>挑出最近的一批<br/>rollout 录像</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-F-5" transform="translate(177.42578125, 395)"><rect class="basic label-container" height="54" style="" width="241.34375" x="-120.671875" y="-27"></rect><g class="label" style="" transform="translate(-90.671875, -12)"><rect></rect><foreignobject height="24" width="181.34375"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>过滤无用内容 + 密钥脱敏</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-G-7" transform="translate(177.42578125, 546.8671875)"><polygon class="label-container" points="74.8671875,0 149.734375,-74.8671875 74.8671875,-149.734375 0,-74.8671875" transform="translate(-74.3671875, 74.8671875)"></polygon><g class="label" style="" transform="translate(-35.8671875, -24)"><rect></rect><foreignobject height="48" width="71.734375"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>这次会话<br/>值得记吗?</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-H-9" transform="translate(70, 746.734375)"><rect class="basic label-container" height="54" style="" width="124" x="-62" y="-27"></rect><g class="label" style="" transform="translate(-32, -12)"><rect></rect><foreignobject height="24" width="64"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>直接跳过</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-I-11" transform="translate(284.8515625, 746.734375)"><rect class="basic label-container" height="102" style="" width="205.703125" x="-102.8515625" y="-51"></rect><g class="label" style="" transform="translate(-72.8515625, -36)"><rect></rect><foreignobject height="72" width="145.703125"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>输出 raw_memory<br/>+ rollout_summary<br/>暂存到本地 SQLite</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-J-13" transform="translate(284.8515625, 886.734375)"><rect class="basic label-container" height="78" style="" width="215.09375" x="-107.546875" y="-39"></rect><g class="label" style="" transform="translate(-77.546875, -24)"><rect></rect><foreignobject height="48" width="155.09375"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>Phase 2（整理归档）<br/>大模型,中等推理深度</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-K-15" transform="translate(284.8515625, 1014.734375)"><rect class="basic label-container" height="78" style="" width="215.125" x="-107.5625" y="-39"></rect><g class="label" style="" transform="translate(-77.5625, -24)"><rect></rect><foreignobject height="48" width="155.125"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>从 SQLite 拉出新记忆<br/>写到磁盘</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-L-17" transform="translate(284.8515625, 1186.6015625)"><polygon class="label-container" points="82.8671875,0 165.734375,-82.8671875 82.8671875,-165.734375 0,-82.8671875" transform="translate(-82.3671875, 82.8671875)"></polygon><g class="label" style="" transform="translate(-43.8671875, -24)"><rect></rect><foreignobject height="48" width="87.734375"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>磁盘文件<br/>真的变了吗?</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-M-19" transform="translate(150.83984375, 1394.46875)"><rect class="basic label-container" height="54" style="" width="223.859375" x="-111.9296875" y="-27"></rect><g class="label" style="" transform="translate(-81.9296875, -12)"><rect></rect><foreignobject height="24" width="163.859375"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>跳过,省一次大模型调用</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-N-21" transform="translate(418.86328125, 1394.46875)"><rect class="basic label-container" height="102" style="" width="212.1875" x="-106.09375" y="-51"></rect><g class="label" style="" transform="translate(-76.09375, -36)"><rect></rect><foreignobject height="72" width="152.1875"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>consolidation agent<br/>整理 MEMORY.md<br/>更新摘要</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-O-23" transform="translate(418.86328125, 1534.46875)"><rect class="basic label-container" height="78" style="" width="232.703125" x="-116.3515625" y="-39"></rect><g class="label" style="" transform="translate(-86.3515625, -24)"><rect></rect><foreignobject height="48" width="172.703125"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>把这次状态<br/>提交成新的 git baseline</p></span></div></foreignobject></g></g></g></g></g></svg>

### Phase 1：从 rollout 里提炼经验

Phase 1 用一个小模型处理，推理深度调低，可以并发跑多个 rollout 的录像。提炼之前会层层过滤：

- **按 session 筛**：临时会话、功能没开（`features.memories = false`）、为子任务临时开的子 agent（rollout 和主任务高度耦合，单独提炼会重复）、距上次活动太近（对话可能还没结束）的，统统跳过。
- **按内容筛**：system 指令块、项目级指令文件 `AGENT.md`、Skill 配置这些静态内容会被剔除，重复记纯属噪音，仅记录不存在的经验性内容作为记忆。
- **密钥脱敏**：API Key、Token 等敏感串在送进模型前替换成 `[REDACTED_SECRET]`，这是 Claude Code 没有专门做的一道防线。

数据备好后交给小模型，这个小模型收到的 system prompt 很长（500 多行），核心是一个 **no-op gate**，要求模型在写任何记忆之前先问自己一句：

```
Will a future agent plausibly act better because of what I write here?
```

我现在写的这条记忆，真的能让未来的 agent 表现更好吗？如果答案是 NO，直接返回空字段、什么都不写。下面是 prompt 原文中对「什么该拦、什么该记」的判断标准：

```
NO-OP / MINIMUM SIGNAL GATE

Before returning output, ask:
"Will a future agent plausibly act better because of what I write here?"

If NO — i.e., this was mostly:
- one-off "random" user queries with no durable insight,
- generic status updates ("ran eval", "looked at logs") without takeaways,
- temporary facts (live metrics, ephemeral outputs) that should be re-queried,
- obvious/common knowledge or unchanged baseline behavior,
- no new artifacts, no new reusable steps, no real postmortem,
- no preference/constraint likely to help on similar future runs,
then return all-empty fields exactly:
{"rollout_summary":"","rollout_slug":"","raw_memory":""}

WHAT COUNTS AS HIGH-SIGNAL MEMORY

The highest-value memories usually fall into one of these buckets:
1. Stable user operating preferences
   - what the user repeatedly asks for, corrects, or interrupts to enforce
2. High-leverage procedural knowledge
   - hard-won shortcuts, failure shields, exact paths/commands
3. Reliable task maps and decision triggers
   - where the truth lives, how to tell when a path is wrong
4. Durable evidence about the user's environment and workflow
   - stable tooling habits, repo conventions, verification expectations

Core principle:
- Optimize for future user time saved, not just future agent time saved.
```

大多数会话会被 no-op 拦下，只有真正产生了可复用经验的会话才会进入后续流程。

### Phase 2：把多个新经验整合归档

Phase 2 用一个更大的模型、中等推理深度，是真正把记忆「写定」到磁盘的环节。承担整理工作的是一个被严格限权的子 agent，源码里叫 **consolidation agent**。

它先拿一把全局锁，避免多个进程同时改记忆文件；然后从 SQLite 里把 Phase 1 留下的、最近被用过的那批记忆加载出来，同步到 `~/.codex/memories/` 目录。

接下来一步是整套流程里最关键的优化：磁盘 sync 完成后，Phase 2 用 **git diff** 检查这个目录有没有真的变化。前面提过这个目录是 git 仓库，每次 Phase 2 跑完都会提交一个 baseline 快照。

如果 Phase 1 这一轮没生成任何新东西，diff 就是空的，整个 Phase 2 直接跳过，**连大模型都不用调一次**。这把「没事可干」这个最常见情况的成本压到了接近零。相比之下，Claude Code 的定期合并机制（autoDream）没有这层短路，每次触发都得让大模型走一遍流程。

diff 不空时，consolidation agent 读这份 diff，把新增的 raw memory 整合到 `MEMORY.md` 对应的 Task Group 里、更新 `memory_summary.md` 摘要、合并同主题的重复记忆、删掉过期或矛盾的记忆。它同时承担了 Claude Code 里 autoDream 定期合并的职责，让记忆库不会因为多次会话堆积而碎片化。

这个 agent 被严格限权：不能再消费一遍旧记忆（避免递归触发记忆生成）、不能上网、不能再开子 agent、MCP server 也被清空，只能写记忆目录里的几个文件。整理完成后提交新的 baseline commit，Phase 2 结束。

## 模型在对话中怎么读这些记忆

记忆文件后台维护好了，主对话里的模型怎么用？

<svg aria-roledescription="flowchart-v2" class="flowchart" id="mermaid-2-1791014766245" role="graphics-document document" style="max-width: 1426.359375px;" viewbox="0 0 1426.359375 198" width="100%" xmlns="http://www.w3.org/2000/svg"><g><marker class="marker flowchart-v2" id="mermaid-2-1791014766245_flowchart-v2-pointEnd" markerheight="8" markerunits="userSpaceOnUse" markerwidth="8" orient="auto" refx="5" refy="5" viewbox="0 0 10 10"><path class="arrowMarkerPath" d="M 0 0 L 10 5 L 0 10 z" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker class="marker flowchart-v2" id="mermaid-2-1791014766245_flowchart-v2-pointStart" markerheight="8" markerunits="userSpaceOnUse" markerwidth="8" orient="auto" refx="4.5" refy="5" viewbox="0 0 10 10"><path class="arrowMarkerPath" d="M 0 5 L 10 10 L 10 0 z" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker class="marker flowchart-v2" id="mermaid-2-1791014766245_flowchart-v2-circleEnd" markerheight="11" markerunits="userSpaceOnUse" markerwidth="11" orient="auto" refx="11" refy="5" viewbox="0 0 10 10"><circle class="arrowMarkerPath" cx="5" cy="5" r="5" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker class="marker flowchart-v2" id="mermaid-2-1791014766245_flowchart-v2-circleStart" markerheight="11" markerunits="userSpaceOnUse" markerwidth="11" orient="auto" refx="-1" refy="5" viewbox="0 0 10 10"><circle class="arrowMarkerPath" cx="5" cy="5" r="5" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker class="marker cross flowchart-v2" id="mermaid-2-1791014766245_flowchart-v2-crossEnd" markerheight="11" markerunits="userSpaceOnUse" markerwidth="11" orient="auto" refx="12" refy="5.2" viewbox="0 0 11 11"><path class="arrowMarkerPath" d="M 1,1 l 9,9 M 10,1 l -9,9" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker class="marker cross flowchart-v2" id="mermaid-2-1791014766245_flowchart-v2-crossStart" markerheight="11" markerunits="userSpaceOnUse" markerwidth="11" orient="auto" refx="-1" refy="5.2" viewbox="0 0 11 11"><path class="arrowMarkerPath" d="M 1,1 l 9,9 M 10,1 l -9,9" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M239.063,93L251.229,93C263.396,93,287.729,93,311.396,93C335.063,93,358.063,93,369.563,93L381.063,93" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MjM5LjA2MjUsInkiOjkzfSx7IngiOjMxMi4wNjI1LCJ5Ijo5M30seyJ4IjozODUuMDYyNSwieSI6OTN9XQ==" id="L_A_B_0" marker-end="url(#mermaid-2-1791014766245_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M477.063,93L481.229,93C485.396,93,493.729,93,501.396,93C509.063,93,516.063,93,519.563,93L523.063,93" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6NDc3LjA2MjUsInkiOjkzfSx7IngiOjUwMi4wNjI1LCJ5Ijo5M30seyJ4Ijo1MjcuMDYyNSwieSI6OTN9XQ==" id="L_B_C_0" marker-end="url(#mermaid-2-1791014766245_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M665.153,65.357L675.261,60.297C685.368,55.238,705.582,45.119,725.277,40.059C744.971,35,764.146,35,773.733,35L783.32,35" data-edge="true" data-et="edge" data-id="L_C_D_0" data-points="W3sieCI6NjY1LjE1MzM3OTE1NjM2OTQsInkiOjY1LjM1NjUwNDE1NjM2OTM1fSx7IngiOjcyNS43OTY4NzUsInkiOjM1fSx7IngiOjc4Ny4zMjAzMTI1LCJ5IjozNX1d" id="L_C_D_0" marker-end="url(#mermaid-2-1791014766245_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M665.153,120.643L675.261,125.703C685.368,130.762,705.582,140.881,720.523,145.941C735.464,151,745.13,151,749.964,151L754.797,151" data-edge="true" data-et="edge" data-id="L_C_E_0" data-points="W3sieCI6NjY1LjE1MzM3OTE1NjM2OTQsInkiOjEyMC42NDM0OTU4NDM2MzA2NX0seyJ4Ijo3MjUuNzk2ODc1LCJ5IjoxNTF9LHsieCI6NzU4Ljc5Njg3NSwieSI6MTUxfV0=" id="L_C_E_0" marker-end="url(#mermaid-2-1791014766245_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M939.844,151L944.01,151C948.177,151,956.51,151,964.177,151C971.844,151,978.844,151,982.344,151L985.844,151" data-edge="true" data-et="edge" data-id="L_E_F_0" data-points="W3sieCI6OTM5Ljg0Mzc1LCJ5IjoxNTF9LHsieCI6OTY0Ljg0Mzc1LCJ5IjoxNTF9LHsieCI6OTg5Ljg0Mzc1LCJ5IjoxNTF9XQ==" id="L_E_F_0" marker-end="url(#mermaid-2-1791014766245_flowchart-v2-pointEnd)" style=";"></path><path class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" d="M1188.297,151L1192.464,151C1196.63,151,1204.964,151,1212.63,151C1220.297,151,1227.297,151,1230.797,151L1234.297,151" data-edge="true" data-et="edge" data-id="L_F_G_0" data-points="W3sieCI6MTE4OC4yOTY4NzUsInkiOjE1MX0seyJ4IjoxMjEzLjI5Njg3NSwieSI6MTUxfSx7IngiOjEyMzguMjk2ODc1LCJ5IjoxNTF9XQ==" id="L_F_G_0" marker-end="url(#mermaid-2-1791014766245_flowchart-v2-pointEnd)" style=";"></path></g><g class="edgeLabels"><g class="edgeLabel" transform="translate(312.0625, 93)"><g class="label" data-id="L_A_B_0" transform="translate(-48, -24)"><foreignobject height="48" width="96"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"><p>每次启动注入<br/>指令上下文</p></span></div></foreignobject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_C_0" transform="translate(0, 0)"><foreignobject height="0" width="0"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"></span></div></foreignobject></g></g><g class="edgeLabel" transform="translate(725.796875, 35)"><g class="label" data-id="L_C_D_0" transform="translate(-8, -12)"><foreignobject height="24" width="16"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"><p>否</p></span></div></foreignobject></g></g><g class="edgeLabel" transform="translate(725.796875, 151)"><g class="label" data-id="L_C_E_0" transform="translate(-8, -12)"><foreignobject height="24" width="16"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"><p>是</p></span></div></foreignobject></g></g><g class="edgeLabel"><g class="label" data-id="L_E_F_0" transform="translate(0, 0)"><foreignobject height="0" width="0"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"></span></div></foreignobject></g></g><g class="edgeLabel"><g class="label" data-id="L_F_G_0" transform="translate(0, 0)"><foreignobject height="0" width="0"><div class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="edgeLabel"></span></div></foreignobject></g></g></g><g class="nodes"><g class="node default" id="flowchart-A-0" transform="translate(123.53125, 93)"><rect class="basic label-container" height="102" style="" width="231.0625" x="-115.53125" y="-51"></rect><g class="label" style="" transform="translate(-85.53125, -36)"><rect></rect><foreignobject height="72" width="171.0625"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>memory_summary.md<br/>(注入时截断到<br/>5000 tokens)</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-B-1" transform="translate(431.0625, 93)"><rect class="basic label-container" height="54" style="" width="92" x="-46" y="-27"></rect><g class="label" style="" transform="translate(-16, -12)"><rect></rect><foreignobject height="24" width="32"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>模型</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-C-3" transform="translate(609.9296875, 93)"><polygon class="label-container" points="82.8671875,0 165.734375,-82.8671875 82.8671875,-165.734375 0,-82.8671875" transform="translate(-82.3671875, 82.8671875)"></polygon><g class="label" style="" transform="translate(-43.8671875, -24)"><rect></rect><foreignobject height="48" width="87.734375"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>当前任务<br/>需要查记忆?</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-D-5" transform="translate(849.3203125, 35)"><rect class="basic label-container" height="54" style="" width="124" x="-62" y="-27"></rect><g class="label" style="" transform="translate(-32, -12)"><rect></rect><foreignobject height="24" width="64"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>直接回答</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-E-7" transform="translate(849.3203125, 151)"><rect class="basic label-container" height="78" style="" width="181.046875" x="-90.5234375" y="-39"></rect><g class="label" style="" transform="translate(-60.5234375, -24)"><rect></rect><foreignobject height="48" width="121.046875"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>在 MEMORY.md<br/>关键词检索</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-F-9" transform="translate(1089.0703125, 151)"><rect class="basic label-container" height="78" style="" width="198.453125" x="-99.2265625" y="-39"></rect><g class="label" style="" transform="translate(-69.2265625, -24)"><rect></rect><foreignobject height="48" width="138.453125"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>按需打开<br/>1-2 个 rollout 文件</p></span></div></foreignobject></g></g><g class="node default" id="flowchart-G-11" transform="translate(1328.328125, 151)"><rect class="basic label-container" height="78" style="" width="180.0625" x="-90.03125" y="-39"></rect><g class="label" style="" transform="translate(-60.03125, -24)"><rect></rect><foreignobject height="48" width="120.0625"><div style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;" xmlns="http://www.w3.org/1999/xhtml"><span class="nodeLabel"><p>生成回答<br/>+ citation block</p></span></div></foreignobject></g></g></g></g></g></svg>

最基础的一层是**被动注入**：`memory_summary.md` 在每次新会话启动时就被塞进模型的指令上下文里（按 5000 token 截断）。模型一打开就有全局印象，不用做任何动作。

**摘要不够用时，模型会主动去查 `MEMORY.md` 手册**：从摘要里提关键词，匹配相关的 Task 块，按需打开 1-2 个 rollout 文件看细节。整轮查记忆有 budget 约束，最多 4-6 次工具调用，避免在查记忆上花太多时间。

还有一个工程细节：**Codex 没让模型直接用通用的 grep / Read 工具去翻 memory 目录**，而是专门挂了一个 memory 专用的 MCP server，给模型暴露 `list` / `read` / `search` 三个限定在 memory 目录范围内的工具。

这么做有两个好处：一是**范围隔离**，search 只在 memory 目录里搜，不会顺手跑到用户工作区乱搜；二是**可溯源**，search / read 返回的是结构化的「文件路径 + 行号 + 内容片段」，回答末尾的引用块才能精准指到 `MEMORY.md:234-236` 这种粒度。

和 Claude Code 对比一下：Claude Code 是后台线程主动挑 5 条相关记忆插进消息，模型被动消费；Codex 是给模型一份摘要做导引，让模型自己判断要不要深挖。

### 用了记忆就要标注引用

这是 Codex 一个 Claude Code 没有的设计。模型在回复末尾会附一段 citation block：

```
<oai-mem-citation>
<citation_entries>
MEMORY.md:45-47|note=[preferred test command]
rollout_summaries/2026-04-10T14-30-00-E5f6-refactor-auth.md:12-15|note=[auth module structure]
</citation_entries>
<rollout_ids>
019c6e27-e55b-73d1-87d8-4e01f1f75043
</rollout_ids>
</oai-mem-citation>
```

里面标注用到的记忆文件名、具体行号、来源 rollout ID。这让记忆变得**可溯源**：你能看到模型这次回答用了哪条记忆、信息从哪里来。

Claude Code 没这一层，因为记忆都是自动注入的，某次回答到底有没有受某条记忆影响，从结果上判断不出来。

### 新鲜度问题怎么处理

对于记忆的新鲜度问题，Claude Code 在注入阶段自动加「这条记忆已经 47 天了，可能过期，先核对再用」这种相对时间警告，让模型自己判断。

Codex 没专门加这种警告，而是让 `MEMORY.md` 里每条记忆都带 `updated_at` 绝对时间戳，再靠每次 Phase 2 跑起来时 consolidation agent 顺手清掉过期或矛盾的内容。

## 手动让它「记住这件事」

大多数情况下记忆由后台流程自动管理，不需要你干预。但你也可以在对话中明确告诉 Codex「把这件事记住」，让它当场写一条记录。

这背后没有专门的命令拦截器，靠的是 Codex 每次启动时塞给模型的那套读记忆指令。模型读到「用户明确请求保存」时，会自己调用文件写入工具，把内容写到 `~/.codex/memories/extensions/ad_hoc/notes/` 下一个带时间戳的文件里。

这里有个时间线值得留意：这条 ad_hoc 笔记本次会话就写到磁盘了，但**本次会话不会回头去读它**。因为整合好的 `MEMORY.md` 和 `memory_summary.md` 在本次会话期间是冻结状态，主对话不会回头改写或重新读取。

ad_hoc 笔记只是先把内容存到磁盘，要等下次启动 Codex 时 Phase 2 把它整合进 `MEMORY.md` 和 `memory_summary.md`，再下下次开启新会话时新摘要才会被注入、真正影响模型的回答。

也就是说，从你说「记住」到真正生效，**中间隔了两次新会话**。Claude Code 当轮就能用，这一点上 Codex 明显更慢。

但 Codex 的好处是写入入口单一（`MEMORY.md` 和 `memory_summary.md` 只能由 consolidation agent 改），ad_hoc 笔记和主流程互不污染，记忆库整体被乱改的风险更小。

## 两套方案对比

把 Codex 和 Claude Code 放在一起，最直观的差别是「性格」。

Claude Code 像一个**实时贴心的助理**：你跟它聊一句什么，它当下就把要点写进记忆，下条消息立刻能用，后台还有一个 forked agent 帮它兜住没记到的部分，记忆按项目隔离、互不干扰。

Codex 像一个**会自己复盘的工程师**：它不在你说话当下记笔记，等你关掉会话之后回顾「上次干了什么、踩了哪些坑、有什么可复用的」，记忆全局共用一份，通过 `cwd` 字段区分是从哪个项目里产生的。

具体到工程取舍，差别主要在三件事上：

- **实时性**：跟 Claude Code 说「以后用中文回答」当条消息就生效；跟 Codex 说同样的话要等下一次（甚至下下次）新会话才生效。Claude Code 优化「当下交互」，Codex 优化「跨会话经验沉淀」。
- **质量控制**：Codex 用一个明确的 no-op gate 拒掉没价值的会话，加上密钥脱敏、`raw_memory` 强制结构这些约束保证记下来的内容真有用；Claude Code 主要靠主模型自觉，相对宽松。
- **可溯源**：Codex 强制模型用了记忆时附 citation，写明用了哪条、出自哪个 rollout；Claude Code 没这个机制，记忆对回答的影响是隐式的。

这两种取舍背后是不同的目标：Claude Code 押注「让 AI 越来越懂这个用户」，粘性强；Codex 押注「让 AI 从过去的任务里学经验」，质量更可控，更工程化。
