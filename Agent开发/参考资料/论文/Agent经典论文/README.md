# Agent 经典论文与综述

整理日期：2026-10-16。收录 5 篇经典研究与 2 篇综述，PDF 来自 arXiv，编号沿用原清单顺序。年份按首次提交年份记录；版本按下载文件核对。

## 论文目录

| 编号 | 论文 / 本地 PDF | 年份 | 版本 | 页数 | 核心研究问题 |
| --- | --- | --- | --- | --- | --- |
| 01 | [ReAct](01_ReAct_2210.03629.pdf) | 2022 | v3 | 33 | Agent 如何交替推理、采取行动并观察结果？ |
| 02 | [Toolformer](02_Toolformer_2302.04761.pdf) | 2023 | v1 | 17 | LLM 如何学习何时调用外部 API、传入什么参数？ |
| 03 | [CoALA](03_CoALA_2309.02427.pdf) | 2023 | v3 | 32 | 如何系统设计 Agent 的记忆、行动与决策架构？ |
| 04 | [Reflexion](04_Reflexion_2303.11366.pdf) | 2023 | v4 | 19 | Agent 如何利用失败反馈改进后续尝试？ |
| 05 | [Generative Agents](05_Generative-Agents_2304.03442.pdf) | 2023 | v2 | 22 | 如何结合记忆、反思和规划维持长期行为？ |
| 06 | [Autonomous Agents 综述](06_Autonomous-Agents-Survey_2308.11432.pdf) | 2023 | v7 | 42 | Agent 的构建、应用、评测与挑战如何组织？ |
| 07 | [Toward Efficient Agents](07_Toward-Efficient-Agents_2601.14192.pdf) | 2026 | v2 | 63 | 如何优化记忆、工具学习和规划的成本与效率？ |

## 简要介绍

### 01. ReAct

**正式标题：** ReAct: Synergizing Reasoning and Acting in Language Models

将推理文本与实际行动交替组织：模型根据已有信息决定行动，通过 API 或环境获取观察结果，再据此更新后续计划。论文在问答、事实核验以及交互式决策任务中验证这种协同方式，是理解 Agent 执行循环的基础研究。

**阅读重点：** 推理、行动、观察如何衔接；外部信息如何帮助修正错误；提示示例如何规定交互轨迹。

来源：[arXiv:2210.03629v3](https://arxiv.org/abs/2210.03629v3)。首次提交于 2022 年，本地为 2023 年修订版本。

### 02. Toolformer

**正式标题：** Toolformer: Language Models Can Teach Themselves to Use Tools

研究如何让语言模型通过自监督方式学习使用工具。方法从少量 API 调用示例出发，生成并筛选带有工具调用的训练数据，使模型学习选择 API、调用时机、参数，以及如何将返回结果用于后续文本预测。工具包括计算器、问答、搜索、翻译与日历。

**阅读重点：** 工具调用训练数据的生成和筛选，以及 API 结果对语言模型预测损失的影响。

来源：[arXiv:2302.04761v1](https://arxiv.org/abs/2302.04761v1)

### 03. CoALA

**正式标题：** Cognitive Architectures for Language Agents

借鉴认知科学和符号人工智能，为语言 Agent 提供统一的架构分析框架。CoALA 用模块化记忆、结构化行动空间和决策过程描述 Agent，涵盖对内部记忆的操作以及对外部环境的行动，可用于比较已有系统和指导新架构设计。

**阅读重点：** 不同记忆模块的职责、内部与外部行动的划分，以及决策过程如何协调这些模块。

来源：[arXiv:2309.02427v3](https://arxiv.org/abs/2309.02427v3)。首次提交于 2023 年，本地为 2024 年修订版本。

### 04. Reflexion

**正式标题：** Reflexion: Language Agents with Verbal Reinforcement Learning

通过语言反馈和反思记忆改进 Agent 的后续尝试。Agent 将任务结果或错误反馈总结为反思文本，保存到情景记忆中，并在下一轮决策时使用这些经验；改进发生在文本上下文和交互过程层面，无需更新模型权重。

**阅读重点：** 反馈如何转成可复用经验、反思记忆如何影响后续尝试，以及反馈来源和质量对效果的影响。

来源：[arXiv:2303.11366v4](https://arxiv.org/abs/2303.11366v4)

### 05. Generative Agents

**正式标题：** Generative Agents: Interactive Simulacra of Human Behavior

提出结合自然语言记忆、反思与规划的生成式 Agent 架构，在包含 25 个角色的虚拟小镇中模拟日常活动和社会互动。系统持续记录经历，检索相关记忆，形成更高层的反思，再用于规划与行动，以维持较长时间跨度上的行为连贯性。

**阅读重点：** 记忆的存储与检索、经历如何形成反思，以及长期计划如何随观察结果调整。

来源：[arXiv:2304.03442v2](https://arxiv.org/abs/2304.03442v2)

### 06. Autonomous Agents 综述

**正式标题：** A Survey on Large Language Model based Autonomous Agents

从 Agent 的构建方法、应用领域、评测策略与研究挑战梳理基于大语言模型的自主 Agent。论文提出统一框架组织已有工作，并覆盖社会科学、自然科学和工程等应用，适合建立整个领域的知识地图。

**阅读重点：** 构建模块之间的关系、应用场景对能力的不同要求，以及评测方法和现有挑战。

来源：[arXiv:2308.11432v7](https://arxiv.org/abs/2308.11432v7)。首次提交于 2023 年，本地版本更新于 2025-03-02；期刊版本可通过 [DOI](https://doi.org/10.1007/s11704-024-40231-1) 查阅。

### 07. Toward Efficient Agents

**本地 PDF 标题：** Toward Efficient Agents: A Survey of Memory, Tool Use, and Planning

arXiv 摘要页仍列为 Toward Efficient Agents: Memory, Tool learning, and Planning，二者对应同一论文编号。

聚焦 Agent 的运行效率，从记忆、工具学习和规划三个模块梳理优化方法，考虑延迟、Token 消耗和执行步数等成本。综述讨论上下文压缩与管理、减少工具调用的训练目标、受控搜索等思路，并从固定预算下的效果与相近效果下的成本两个角度组织评测。

**阅读重点：** 各模块的成本来源、效率指标如何定义，以及如何比较任务效果与运行成本的权衡。

来源：[arXiv:2601.14192v2](https://arxiv.org/abs/2601.14192v2)。首次提交于 2026-01-20，本地版本更新于 2026-07-03。

## 建议阅读顺序

先读 **Autonomous Agents 综述 → ReAct → Toolformer**，建立领域全景与执行、工具调用基础；接着读 **CoALA → Reflexion → Generative Agents**，理解架构、经验反馈与长期记忆；最后读 **Toward Efficient Agents**，从 Token、延迟和执行步数角度分析系统效率。
