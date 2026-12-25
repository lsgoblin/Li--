# DeepSeek 相关技术论文

整理日期：2026-10-16。以下 7 篇论文均从 arXiv 下载，文件编号沿用原清单顺序；年份按首次提交年份记录，版本与页数按本地 PDF 记录。

## 论文目录

| 编号 | 论文 / 本地 PDF | 年份 | 版本 | 页数 | 研究重点 |
| --- | --- | --- | --- | --- | --- |
| 01 | [DeepSeek-V4](01_DeepSeek-V4_2606.19348.pdf) | 2026 | v1 | 58 | CSA、HCA、百万 token 上下文、mHC |
| 02 | [You Only Cache Once（YOCO）](02_YOCO_2405.05254.pdf) | 2024 | v2 | 20 | 共享全局 KV Cache、加速 Prefill |
| 03 | [Cross-Layer Attention（CLA）](03_Cross-Layer-Attention_2405.12981.pdf) | 2024 | v1 | 16 | 相邻 Transformer 层共享 KV |
| 04 | [Engram / Conditional Memory](04_Engram_2601.07372.pdf) | 2026 | v2 | 35 | 条件记忆、N-gram 查表、稀疏容量分配 |
| 05 | [mHC](05_mHC_2512.24880.pdf) | 2025 | v2 | 19 | 流形约束超连接、训练稳定性 |
| 06 | [DeepSeek-V2](06_DeepSeek-V2_2405.04434.pdf) | 2024 | v5 | 52 | MLA、DeepSeekMoE、低成本推理 |
| 07 | [DeepSeek-V3.2](07_DeepSeek-V3.2_2512.02556.pdf) | 2025 | v1 | 23 | DSA、强化学习、Agent 训练 |

## 简要介绍

### 01. DeepSeek-V4

**正式标题：** DeepSeek-V4: Towards Highly Efficient Million-Token Context Intelligence

介绍 DeepSeek-V4-Pro 与 DeepSeek-V4-Flash 的架构和训练方法，两者均支持百万 token 上下文。核心包括结合压缩稀疏注意力（CSA）与高度压缩注意力（HCA）的混合注意力架构、改进残差连接的 mHC，以及 Muon 优化器。

**阅读重点：** CSA 与 HCA 如何分工，以及长上下文下计算量、KV Cache 和模型效果之间的权衡。

来源：[arXiv:2606.19348v1](https://arxiv.org/abs/2606.19348v1)

### 02. You Only Cache Once（YOCO）

**正式标题：** You Only Cache Once: Decoder-Decoder Architectures for Language Models

提出由 self-decoder 和 cross-decoder 组成的 decoder-decoder 架构。前者生成全局 KV Cache，后者通过交叉注意力复用这份缓存，从而降低显存需求；其计算流程还允许 Prefill 提前结束部分计算，加快长输入处理。

**阅读重点：** 两个 decoder 的职责、KV 共享方式，以及 Prefill 提前退出为何不改变最终输出。

来源：[arXiv:2405.05254v2](https://arxiv.org/abs/2405.05254v2)

### 03. Cross-Layer Attention（CLA）

**正式标题：** Reducing Transformer Key-Value Cache Size with Cross-Layer Attention

在 MQA/GQA 通过多个查询头共享 KV 头的思路上，进一步让相邻层共享 Key 和 Value。论文在从头训练的 1B、3B 模型上研究显存与精度的权衡，并展示了相对 MQA 再将 KV Cache 减半、同时维持接近原有精度的配置。

**阅读重点：** 跨头共享与跨层共享的区别，以及共享层数对缓存大小和模型精度的影响。

来源：[arXiv:2405.12981v1](https://arxiv.org/abs/2405.12981v1)

### 04. Engram / Conditional Memory

**正式标题：** Conditional Memory via Scalable Lookup: A New Axis of Sparsity for Large Language Models

将“条件记忆”作为条件计算之外的另一种稀疏机制。Engram 通过现代化的 N-gram 嵌入实现常数时间查表，为模型提供静态知识与局部模式的存储能力，并研究在 MoE 计算参数与记忆参数之间如何分配容量。

**阅读重点：** 查表如何与神经网络计算配合、稀疏容量分配规律，以及确定性寻址如何支持主机内存预取。

来源：[arXiv:2601.07372v2](https://arxiv.org/abs/2601.07372v2)

### 05. mHC

**正式标题：** mHC: Manifold-Constrained Hyper-Connections

研究扩展残差连接后的训练稳定性问题。Hyper-Connections 扩展残差流并增加连接方式，但也可能破坏残差连接的稳定传播特性；mHC 通过将连接映射约束到特定流形，改善稳定性与可扩展性，并配合底层实现优化控制开销。

**阅读重点：** 普通残差连接、HC 与 mHC 的结构差异，以及约束连接映射为何能改善深层网络训练。

来源：[arXiv:2512.24880v2](https://arxiv.org/abs/2512.24880v2)。首次提交于 2025 年，本地版本修订于 2026 年。

### 06. DeepSeek-V2

**正式标题：** DeepSeek-V2: A Strong, Economical, and Efficient Mixture-of-Experts Language Model

介绍结合多头潜在注意力（MLA）与 DeepSeekMoE 的语言模型。MLA 将 KV 信息压缩到潜在表示以减少推理缓存，DeepSeekMoE 则通过稀疏专家计算扩展模型容量；模型总参数为 236B，每个 token 激活 21B，支持 128K 上下文。

**阅读重点：** MLA 如何压缩 KV Cache，以及 MoE 的总参数量和单 token 激活参数量分别影响什么。

来源：[arXiv:2405.04434v5](https://arxiv.org/abs/2405.04434v5)

### 07. DeepSeek-V3.2

**正式标题：** DeepSeek-V3.2: Pushing the Frontier of Open Large Language Models

围绕高效长上下文、推理能力和 Agent 能力展开。主要贡献包括降低长上下文注意力成本的 DeepSeek Sparse Attention（DSA）、可扩展的强化学习训练框架，以及大规模 Agent 任务合成流程，用于加强工具使用和复杂交互任务中的表现。

**阅读重点：** 稀疏注意力如何选择信息，以及强化学习和合成任务数据如何共同支持推理与工具使用。

来源：[arXiv:2512.02556v1](https://arxiv.org/abs/2512.02556v1)

## 建议阅读顺序

先读 **DeepSeek-V2 → DeepSeek-V3.2 → DeepSeek-V4**，建立架构演进主线；再读 **YOCO → CLA**，对比 KV Cache 共享方法；最后结合 **mHC、Engram** 理解连接结构与条件记忆。

以上按研究主题组织阅读关系，各论文中的具体技术是否被 V4.1 Flash 采用，应以该模型的正式技术资料为准。
