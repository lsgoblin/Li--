# AI Agent 架构三要素：Loop、Runtime与 Sandbox

> - 来源：[AI Agent 架构三要素：Loop、Runtime与 Sandbox](https://zhuanlan.zhihu.com/p/2051723180298056592)
> - 整理：保留原文章节编号、列表与 Python 代码示例。16 张配图中有 10 张承载了对照表格、流程与清单，已按原图转录为文字并标注「据原文配图转录」，其余配图略去。原文第 2 节章标题缺失（小节直接从 2.1 开始）、第 3 节两个小节都编号为 3.2，均为原文如此，未自行补写。

## 1 概述

### 1.1 核心定义

现代 AI Agent 系统从用户意图到最终结果的完整生命周期，由三个相互嵌套的核心概念共同承载：

- **Agent Loop（智能体执行循环）：**即 LLM 驱动的感知→推理→规划→执行→观察→评估的6步循环。决定 Agent 如何决策、迭代和自我纠正。
- **Runtime（智能体运行时）：**为 Loop 提供工具调用、记忆管理、多 Agent 协作、可观测性等基础设施。目前主流框架包括 LangChain、AutoGen、CrewAI 等。
- **Sandbox（安全执行沙箱）：**在代码执行、工具调用、文件操作等不可信行为发生前，提供进程、容器或虚拟机级别的隔离保护，防止宿主环境被逃逸或滥用。

### 1.2 三层架构

三者呈现严格的嵌套关系：

- Sandbox 在最外层：所有 Agent 行为最终都在某个隔离环境中执行
- Runtime 在中间层：为 Loop 提供运行所需的一切基础设施
- Agent Loop 在最内层：是 Runtime 中的一个逻辑循环，调用工具和 LLM

**核心关系：**  
Agent Loop 定义 _做什么_，Runtime 定义 _怎么做_，Sandbox 定义 _在哪里做及在什么约束下做_。三者共同构成一个既自主又安全的 AI Agent 系统。

### 2.1 六步执行流程

标准 Agent Loop 包含以下 6 个步骤：

- Perceive（感知）：收集用户输入、环境状态、历史消息
- Reason（推理）：LLM 分析当前状态，决定下一步行动
- Plan（规划）：将复杂任务分解为子任务，生成行动序列
- Act（执行）：调用外部工具（搜索、代码执行、API 调用等）
- Observe（观察）：收集工具返回结果，更新上下文
- Evaluate（评估）：判断是否完成任务，或需要继续迭代

**关键特性**：

Loop 是"事件驱动"的——每次工具调用结果都会触发下一轮推理，而非一次性生成全部步骤。

**设计陷阱：**

Loop 中最常见的问题：**死循环**（工具永远失败但 LLM 一直重试）和 **Token 爆炸**（每轮把全部历史塞入 Context Window）。工程上需设置 max_turns 上限 + 滑动窗口压缩 + 错误重试退避策略。

### 2.2 Loop 模式对比

*据原文配图转录：*

| 模式 | 代表框架 | 核心特征 | 适用场景 |
| --- | --- | --- | --- |
| ReAct | LangChain, LlamaIndex | Reasoning + Acting 交替，Thought → Action → Observation 三元组 | 单 Agent 工具调用、搜索推理 |
| Plan-Execute | AutoGen, CrewAI | 先生成完整计划再逐步执行，规划与执行解耦 | 长任务分解、项目级自动化 |
| MCTS / Tree-of-Thought | OpenAI o1 style | 蒙特卡洛树搜索，多路径并发探索，回溯剪枝 | 数学推理、代码生成、复杂决策 |
| Multi-Agent | AutoGen, Swarm | 多个 Agent 互相发消息，各 Agent 拥有独立 Loop | 协作编程、角色扮演、软件开发流水线 |
| Reflexion | Reflexion 论文实现 | 引入语言反馈的自我批评机制，失败后反思并修正策略 | 代码调试、决策优化 |

### 2.3 Python 实现骨架

以下是一个最小化的 Agent Loop 实现示例：

```
class AgentLoop:
    def __init__(self, llm, tools, memory, max_turns=20):
        self.llm      = llm
        self.tools    = {t.name: t for t in tools}
        self.memory   = memory
        self.max_turns = max_turns

    def run(self, user_input: str) -> str:
        # Step 1: 初始化上下文
        messages = self.memory.load() + [{"role": "user", "content": user_input}]

        for turn in range(self.max_turns):
            # Step 2: LLM 推理
            response = self.llm.chat(messages, tools=list(self.tools.values()))

            # Step 3 & 6: 判断是否 Final Answer
            if response.finish_reason == "stop":
                self.memory.save(messages + [response.message])
                return response.content   # 任务完成，退出 Loop

            # Step 4: 执行工具调用（在 Sandbox 内）
            tool_calls = response.tool_calls
            messages.append(response.message)

            for call in tool_calls:
                tool   = self.tools[call.name]
                result = tool.execute(call.args)   # → Sandbox

                # Step 5: 注入观察结果
                messages.append({
                    "role":         "tool",
                    "tool_call_id": call.id,
                    "content":      str(result),
                })

        raise MaxTurnsExceeded(f"超过最大迭代次数 {self.max_turns}")
```

## 3. Runtime -智能体运行时

### 3.1 定义与职责

Agent Runtime 是将 Agent Loop 的**逻辑语义**转化为**可执行计算**的基础设施层。类比编程语言的运行时（JVM、Node.js v8），Agent Runtime 负责：

*据原文配图转录：*

- **LLM 推理管理**：抽象不同 LLM Provider（OpenAI / Claude / Gemini / 本地 Ollama），统一 Chat API，处理流式输出、重试、限流。
- **工具注册与路由**：维护工具注册表，解析 LLM 输出的 Function Call JSON，路由到正确的工具实现，封装执行结果。
- **记忆与状态管理**：Short-term Memory（Context Window）+ Long-term Memory（向量数据库）+ 会话状态持久化。
- **可观测性**：Tracing（每步 span）、Metrics（latency / token cost）、Logging，对接 LangSmith / Langfuse / OpenTelemetry。

### 3.2 五层架构

现代 Agent Runtime 通常包含以下五层：

- LLM 管理层：模型路由、Token 管理、重试与降级策略
- 工具注册层：工具定义、参数校验、权限控制、调用日志
- 记忆管理层：短期记忆（上下文窗口）、长期记忆（向量数据库）、工作记忆（跨会话存储）
- 执行调度层：Loop 引擎、并发控制、超时与熔断
- 可观测层：Tracing、Metrics、Logging、Debug 界面

生产级 Runtime 还需考虑：多租户隔离、速率限制、成本追踪、A/B 测试能力。

### 3.2 主流框架对比

*据原文配图转录：*

| 框架 | 语言 | LOOP 模型 | 工具生态 | 记忆支持 | 多 AGENT | 适合场景 |
| --- | --- | --- | --- | --- | --- | --- |
| LangChain | Python / JS | ReAct / LCEL | ★★★★★ 最丰富 | ConversationBuffer / VectorStore | 有限 | 快速原型、工具链拼装 |
| LlamaIndex | Python | ReAct / FnAgent | ★★★★ RAG 专精 | Chat Store + VectorIndex | 有限 | 知识库问答、RAG 增强 |
| AutoGen | Python | Conversational Multi-Agent | ★★★ 可扩展 | 消息历史 | 原生支持 | 多 Agent 协作、代码生成 |
| CrewAI | Python | Role-based Plan-Execute | ★★★ 角色化工具 | 任务上下文 | 原生支持 | 角色分工、工作流自动化 |
| Semantic Kernel | C# / Python | Planner-based | ★★★★ Azure 生态 | Memory Store | 有限 | 企业级 .NET 应用 |
| OpenAI Assistants | HTTP API | Thread-based Loop | ★★★★ 原生工具 | Thread 持久化 | 不支持 | 快速集成 GPT 能力 |
| Anthropic Claude MCP | 任意语言 | Tool-use Loop | ★★★★ MCP 生态 | Context 滑窗 | 实验中 | Claude 工具扩展、桌面应用 |

## 4. Sandbox -安全执行沙箱

### 4.1 为何需要 Sandbox

AI Agent 的核心能力之一是**执行代码**——这带来了巨大的安全风险。LLM 有时会生成恶意代码、无限循环、文件删除命令或网络扫描脚本。如果没有 Sandbox，这些代码将直接在主机环境执行，可能造成不可逆破坏。

*据原文配图转录，四类典型风险：*

- **代码执行风险**：Agent 生成的 Python / Shell 脚本可能执行 `rm -rf`、`os.fork()` 炸弹、网络端口扫描等危险操作。
- **数据泄露风险**：未隔离的 Agent 可能读取宿主机的密钥文件（`~/.ssh`、`.env`）并通过 HTTP 外传。
- **资源耗尽风险**：无限循环、内存分配炸弹、CPU 密集计算会耗尽宿主资源，影响其他服务。
- **横向移动风险**：Agent 可能利用内网访问权限攻击其他服务，形成 Prompt Injection → 内网渗透的攻击链。

### 4.2隔离技术全景

*据原文配图转录：*

| 层级 | 定位 | 代表技术 |
| --- | --- | --- |
| 进程级隔离 | 轻量 / 快速 | seccomp-bpf、Linux Namespaces、cgroups v2、AppArmor / SELinux、chroot / pivot_root |
| 容器级隔离 | 均衡 / 主流 | Docker / OCI、gVisor (runsc)、Kata Containers、Sysbox、Nsjail |
| VM 级隔离 | 强隔离 / 较慢 | Firecracker MicroVM、QEMU / KVM、Cloud Hypervisor、Hyper-V / WSL2、AWS Nitro Enclaves |
| 解释器级隔离 | 极轻量 / 受限 | WebAssembly (WASM)、Pyodide (Python→JS)、Deno Permissions、RestrictedPython、eBPF Policy Engine |

### 4.3主流Sandbox对比

*据原文配图转录：*

| 方案 | 隔离级别 | 启动延迟 | 内核共享 | 网络隔离 | Agent 适用性 |
| --- | --- | --- | --- | --- | --- |
| E2B Sandbox | MicroVM | ~150ms | 否（独立内核） | ✅ 可控出站 | Agent 专用，推荐 |
| Firecracker | MicroVM | ~125ms | 否（独立内核） | ✅ virtio-net | 适合自建平台 |
| gVisor | Sandbox Kernel | ~30ms | 部分（Sentry 层） | ✅ netstack | Google 生产使用 |
| Docker + seccomp | 容器 | ~10ms | 是（共享内核） | ✅ 桥接网络 | 需强化配置 |
| WebAssembly | 解释器 | <5ms | 是（进程内） | ⚠️ 受限 | 仅适合计算密集 |
| Modal | Container + VM | ~200ms | 否 | ✅ 策略可配 | 云端 Agent 推荐 |
| Daytona | 容器 | ~50ms | 是 | ✅ 隔离工作区 | 开发类 Agent |

### 4.4 Sandbox Escape 风险与防御

*据原文配图转录：*

| 攻击向量 | 描述 | 防御措施 |
| --- | --- | --- |
| 内核漏洞利用 | 共享内核的容器可通过内核 CVE 逃逸（如 Dirty Pipe） | 使用 gVisor / Firecracker；及时更新内核；启用 seccomp allowlist |
| 挂载逃逸 | Docker socket 挂载、`/proc` 目录遍历 | 禁止挂载 docker.sock；使用 read-only roots；限制 `/proc` 访问 |
| 网络渗透 | 通过 Agent 访问内网元数据 API（如 169.254.169.254） | iptables 出站白名单；禁止访问 AWS / GCP 元数据 IP；DNS 过滤 |
| Prompt Injection | 恶意输入诱导 Agent 执行危险操作 | 对工具调用参数做语义校验；危险操作需人工确认；输出过滤 |
| 资源耗尽（DoS） | 无限循环、内存炸弹、fork bomb | cgroups CPU / Memory / PID 限制；超时强制终止；per-agent 资源配额 |
| 供应链攻击 | Agent 被诱导安装恶意 pip 包 | 只读文件系统 + 离线包镜像；pip 依赖白名单；安装前扫描 |

**黄金法则：**

Agent Sandbox 应遵循 **最小权限原则**：默认拒绝一切，按需开白。

绝对不能将以下资源暴露给 Sandbox：宿主机 Docker Socket、云厂商元数据 API、内网服务发现端口、SSH 私钥目录。

## 5. 三者协同

### 5.1 完整协作流程

在真实的 Agent 系统中，Loop、Runtime 和 Sandbox 是紧密耦合的：Loop 调度 Runtime，Runtime 委托 Sandbox 执行不可信代码。以下是一次典型的"写代码→运行→修复"任务的完整执行路径：

*据原文配图转录，一次迭代的完整链路：*

1. **User → Agent Loop Controller**：任务输入；Controller 负责迭代管理、终止判断、上下文组装。
2. **Controller → LLM Runtime**：发出推理请求（GPT-4o / Claude / Gemini）。
3. **LLM → Tool Registry**：返回 tool_call，Registry 做路由、参数验证、权限检查。
4. **Tool Registry → Sandbox（MicroVM）**：执行请求进入沙箱，沙箱内提供 Python Exec、File System、Network Policy 三类能力边界。
5. **Sandbox → Observe → Context**：执行结果写回上下文。
6. **回到 Controller**：进入下一轮迭代，直到终止条件满足。

旁路：Memory（Short + Long Term）为上下文组装提供记忆；Tracing（Spans / Logs / Metrics）全程记录每一步。

### 5.2 职责边界

*据原文配图转录：*

**Agent Loop 负责**

- 何时停止迭代
- 任务是否完成的判断逻辑
- 如何组装每轮的上下文
- 错误时是重试还是放弃
- 多 Agent 间的消息协调

**Runtime 负责**

- LLM API 调用与重试
- 工具注册与发现
- Token 计数与压缩
- 向量检索与记忆写回
- 分布式追踪与日志

**Sandbox 负责**

- 代码执行的物理隔离
- 文件系统读写权限
- 网络出站策略控制
- CPU / 内存资源配额
- 执行超时强制终止

## 6. 参考资料

*据原文配图转录：*

| # | 文献 / 资源 | 类型 | 核心贡献 |
| --- | --- | --- | --- |
| 1 | Yao et al., ReAct: Synergizing Reasoning and Acting in Language Models, ICLR 2023 | 学术论文 | 提出 ReAct Loop 范式，奠定 Agent 执行循环的理论基础 |
| 2 | Shinn et al., Reflexion: Language Agents with Verbal Reinforcement Learning, NeurIPS 2023 | 学术论文 | 引入自我反思机制，增强 Agent Loop 的错误恢复能力 |
| 3 | Wei et al., Chain-of-Thought Prompting Elicits Reasoning in LLMs, NeurIPS 2022 | 学术论文 | CoT 推理是 Agent Loop Reason 步骤的核心机制 |
| 4 | Google, gVisor: Container Security via Application Kernel, USENIX ATC 2020 | 学术论文 | 提出 User-space Kernel 的 Sandbox 架构，Google 生产在用 |
| 5 | AWS, Firecracker: Lightweight Virtualization For Serverless Applications, NSDI 2020 | 学术论文 | MicroVM 轻量化方案，启动 <125ms，Lambda / Fargate 底层 |
| 6 | Anthropic, Model Card and Evaluations for Claude, 2024 | 技术报告 | MCP（Model Context Protocol）工具调用规范及安全边界 |
| 7 | OpenAI, Assistants API Documentation, 2024 | 官方文档 | Thread-based Agent Loop 的官方实现规范 |
| 8 | LangChain, LangGraph: Building Stateful Multi actor Applications, 2024 | 技术文档 | 基于有向图的 Loop 建模，支持持久化和人工介入 |
| 9 | E2B, Secure Sandboxed Cloud Environments for AI Agents, 2024 | 产品文档 | 专为 AI Agent 设计的 MicroVM Sandbox 托管服务 |
| 10 | OWASP, Top 10 for Large Language Model Applications, v1.1 2023 | 安全标准 | LLM 应用安全威胁建模，包含 Prompt Injection 和 Sandbox Escape |
