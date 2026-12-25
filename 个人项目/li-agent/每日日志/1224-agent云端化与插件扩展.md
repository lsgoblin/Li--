---
维护日期: 2026-12-24
cssclasses:
  - li-agent-cards
---

# Li-Agent 云端化与插件扩展问答

- [[#01 云端业务与架构扩展]]
- [[#02 Li-Agent 的产品定位]]
- [[#03 云端的概念与应用场景]]
- [[#04 个人开发者的安全设计]]
- [[#05 企业云端 Agent]]
- [[#06 从项目目录看云端化]]
- [[#07 Harness 如何支持扩展]]
- [[#08 插件与生态扩展]]
- [[#09 外置插件的处理流程]]

---

## 01 云端业务与架构扩展

**提问**

> 我需要进行未来的展望，就是讨论该coding-agent的扩展性，如果后续需要发展云端业务，此时应该如何处理

**回答**

结合目前 **Li-Agent（Coding-Agent）** 的代码架构，我认为未来可以将它从一个本地终端编程助手，逐步发展为一个支持本地执行、云端执行、远程协作的 **云原生 AI 编程平台**。

现阶段的架构已经具备一定的扩展基础，后续重点在于 Agent 运行环境的解耦、分布式任务调度、工作空间隔离以及会话状态管理。

#### 一、现有架构的扩展性分析

目前项目已经进行了比较清晰的模块划分。

| 现有模块 | 当前职责 | 未来云端扩展方向 |
|---|---|---|
| `agent_ai` | 模型调用与服务商适配 | 统一模型网关、负载均衡、用量计费 |
| `agent_core` | Agent 循环与状态管理 | 云端 Agent 执行引擎 |
| `harness` | 运行环境与工具装配 | 本地和云端运行环境适配 |
| `tools` | 文件操作、Shell、搜索等 | 远程沙箱工具执行 |
| `plugin_runtime` | 插件注册与生命周期管理 | 云端插件管理与权限控制 |
| `core/session` | 本地会话持久化与恢复 | 分布式会话存储 |
| `cli` | 终端用户交互 | Web、IDE、移动端接入 |
| `sdk` / `RPC` | 外部程序调用 | HTTP API、远程服务接入 |
| `RunEvent` | 运行过程事件通知 | 实时事件推送与历史回放 |

其中，**Agent 核心逻辑与终端交互已经具备一定程度的解耦**，这是未来发展云端业务的重要基础。

目前主要的限制有：

- 工作空间依赖本地文件系统。
- Shell 命令依赖本地操作系统。
- 会话持久化依赖本地文件和进程锁。
- 运行事件暂时不支持持久化和历史重放。
- 缺少多用户、多租户及分布式任务调度机制。

这些问题可以通过渐进式重构解决，现有 Agent Loop 可以继续复用。

---

#### 二、未来云端整体架构设计

建议采用 **控制平面（Control Plane）与执行平面（Execution Plane）分离** 的架构。

```mermaid
flowchart TB
    subgraph Client["客户端层"]
        CLI[CLI 终端]
        WEB[Web 工作台]
        IDE[IDE 插件]
        APP[移动端]
    end

    subgraph Control["控制平面"]
        API[API Gateway]
        AUTH[用户认证与权限管理]
        TASK[任务管理服务]
        SESSION[会话管理服务]
        SCHEDULER[任务调度器]
        EVENT[实时事件服务]
    end

    subgraph Execution["执行平面"]
        MQ[任务队列]
        W1[Agent Worker 1]
        W2[Agent Worker 2]
        W3[Agent Worker N]
        S1[独立沙箱 1]
        S2[独立沙箱 2]
        S3[独立沙箱 N]
    end

    subgraph Infrastructure["基础设施层"]
        DB[(PostgreSQL)]
        REDIS[(Redis)]
        OSS[(对象存储)]
        MODEL[统一模型网关]
        GIT[Git 仓库]
    end

    CLI & WEB & IDE & APP --> API
    API --> AUTH
    API --> TASK & SESSION & EVENT
    TASK --> SCHEDULER --> MQ
    MQ --> W1 & W2 & W3
    W1 --> S1
    W2 --> S2
    W3 --> S3
    SESSION --> DB
    TASK --> DB
    EVENT --> REDIS
    W1 & W2 & W3 --> MODEL
    W1 & W2 & W3 --> EVENT
    S1 & S2 & S3 --> OSS & GIT
```

##### 控制平面

负责整个云端平台的业务管理。

- 用户登录与身份认证
- 项目和仓库管理
- 任务创建、取消与调度
- 会话管理
- 人工审批
- Token 用量统计与计费
- 运行状态监控

##### 执行平面

负责实际运行 Coding-Agent。

- 加载项目代码
- 初始化 Agent Runtime
- 调用大模型
- 执行文件修改
- 执行 Shell 命令
- 运行测试
- 生成代码差异
- 回传执行结果

当用户数量增加时，可以通过增加 Agent Worker 实例实现水平扩容。

---

#### 三、现有项目需要进行哪些改造

这是我认为当前项目最值得提前考虑的部分。

##### 1. 抽象运行环境，支持本地与远程执行

目前项目的一个主要耦合点在于：

[harness/runtime.py](../../../Li-Agent/src/coding_agent/harness/runtime.py)

运行时需要绑定本地工作空间、Shell 路径以及工具注册表。

未来可以引入统一的执行环境接口。

```python
class ExecutionEnvironment(Protocol):

    async def read_file(self, path: str) -> str:
        ...

    async def write_file(
        self, path: str, content: str
    ) -> None:
        ...



    async def execute(
        self, command: str
    ) -> CommandResult:
        ...

    async def close(self) -> None:
        ...
```

然后提供不同的实现。

```text
ExecutionEnvironment
├── LocalEnvironment
├── DockerEnvironment
├── RemoteEnvironment
└── KubernetesEnvironment
```

这样 Agent 可以通过统一接口使用不同的运行环境。

```python
# 本地执行
environment = LocalEnvironment(workspace)

# 云端执行
environment = RemoteEnvironment(sandbox_id)

agent = Agent(environment=environment)
```

以上是建议的接口设计，尚未在当前项目中实现。

第一版云端服务还可以直接将现有 Agent 整体放进独立沙箱运行，减少对现有文件工具的改造，后续再根据需求逐步抽象。

##### 2. 抽象会话存储

当前的 [session.py](../../../Li-Agent/src/coding_agent/core/session.py) 已经实现了会话快照、执行前日志以及进程锁，这些机制具有很好的复用价值。

未来可以抽象为：

```text
SessionStore
├── LocalSessionStore
└── PostgreSQLSessionStore
```

建议按照数据特征进行存储划分。

| 数据类型 | 存储方案 |
|---|---|
| 用户、组织、项目 | PostgreSQL |
| 会话消息、任务状态、审批记录 | PostgreSQL |
| 临时缓存、Worker 心跳 | Redis |
| 工作空间快照 | S3 / OSS |
| 代码版本 | Git |
| 运行日志与事件 | 持久化事件表或日志系统 |

云端会话还需要处理多个客户端同时操作同一会话的问题，可以引入版本号、事务和任务租约，确保同一时刻只有一个有效执行者修改会话。

##### 3. 将 Agent 运行任务异步化

本地 Agent 通常由用户当前的终端进程驱动。

云端业务需要支持用户关闭浏览器或电脑后，Agent 依然能够继续执行任务。

因此可以将每次 Agent 运行抽象为一个独立的 `Task`。

```mermaid
stateDiagram-v2
    [*] --> Queued: 创建任务
    Queued --> Running: 分配 Worker
    Running --> WaitingApproval: 等待用户审批
    WaitingApproval --> Queued: 审批通过
    WaitingApproval --> Cancelled: 拒绝执行
    Running --> Completed: 执行成功
    Running --> Failed: 执行失败
    Running --> Cancelled: 用户取消
    Failed --> Queued: 确认可安全重试
    Completed --> [*]
    Cancelled --> [*]
```

这将支持以下业务场景：

- 用户提交一个耗时较长的代码重构任务。
- Agent 在云端持续运行。
- 用户关闭本地电脑。
- Agent 遇到需要审批的操作时暂停。
- 用户通过手机或网页进行审批。
- Agent 继续执行并生成修改结果。

这里需要保留当前项目已有的防重复执行机制。对于执行结果未知的 Shell 命令，不能因为 Worker 重启就直接重新执行。

##### 4. 将现有事件机制扩展为实时通信服务

这是目前项目中非常适合云端化的设计。

项目已经具备 [RunEvent 运行事件协议](../../../Li-Agent/docs/spec/runtime-events.md)，并支持 JSONL 和本地 RPC。

未来可以在此基础上增加远程事件传输层。

```text
Agent Loop
    │
    ▼
 RunEvent
    │
    ├── CLI Renderer
    ├── JSONL
    ├── RPC
    ├── SSE
    ├── WebSocket
    └── Event Store
```

Web 端可以实时展示：

- 模型流式输出
- 工具调用过程
- 文件修改 Diff
- 测试执行结果
- Token 消耗
- 审批请求
- 任务执行状态

目前 `RunEvent` 主要用于即时通知。云端版本还需要增加事件序号、持久化、断线续传和访问控制，并将任务最终状态单独可靠地保存。

这样可以复用现有运行事件协议，降低开发 Web 工作台的成本。

---

#### 四、云端 Coding-Agent 最重要的问题——沙箱隔离

Coding-Agent 和普通的 AI 聊天应用存在一个关键区别，它具有实际执行代码和操作文件的能力。

因此，发展云端业务时，**执行环境隔离应该作为最优先考虑的基础设施能力之一。**

每个任务可以分配独立的工作空间和执行环境。

```text
云端执行集群
│
├── Sandbox A
│   ├── 用户 A 的代码
│   ├── 独立文件系统
│   └── 独立运行环境
│
├── Sandbox B
│   ├── 用户 B 的代码
│   ├── 独立文件系统
│   └── 独立运行环境
│
└── Sandbox C
    ├── 用户 C 的代码
    ├── 独立文件系统
    └── 独立运行环境
```

可以分阶段选择技术方案。

| 技术方案 | 适用阶段 |
|---|---|
| Docker | 本地开发、可信任务原型验证 |
| 托管云沙箱 | 快速验证云端 MVP |
| Kubernetes + gVisor | 多租户执行集群 |
| Firecracker / Kata Containers | 对隔离要求较高的业务 |

同时需要考虑：

- CPU、内存、磁盘和执行时间限制
- 网络访问控制
- 用户工作空间隔离
- Git 临时授权
- 模型密钥隔离
- 插件与 MCP 权限控制
- 操作审计与敏感数据脱敏
- 任务结束后的资源回收

现有的工具权限、人工审批和插件隔离机制可以继续保留，作为应用层的安全控制。云端还需要独立的基础设施隔离边界。

---

#### 五、未来可以发展哪些云端业务

建议从三个方向进行规划。

##### 方向一：Cloud Agent 云端自主编程

用户直接连接 GitHub 或 GitLab 仓库，提交自然语言任务。

例如：

> 帮我修复项目中所有失败的单元测试，完成后创建一个 PR。

执行流程为：

```text
用户提交任务
      ↓
创建云端沙箱
      ↓
拉取指定版本代码
      ↓
Agent 分析项目
      ↓
修改代码并运行测试
      ↓
生成 Diff
      ↓
用户审核
      ↓
创建 Pull Request
      ↓
回收云端资源
```

这是我最推荐优先发展的方向，与当前项目的能力重合度最高。

##### 方向二：本地与云端混合执行

保留目前的 CLI 产品，同时提供云端执行能力。

未来可以设计类似以下命令：

```bash
# 本地执行
li-agent run "修复当前项目的测试"

# 提交云端任务
li-agent cloud run "重构用户认证模块"

# 查看云端任务
li-agent cloud tasks

# 实时查看执行过程
li-agent cloud logs task-123

# 获取云端生成的代码修改
li-agent cloud pull task-123
```

还可以提供两种部署模式：

- **云端托管 Worker**：用户直接使用平台提供的计算资源。
- **自托管 Worker**：企业在自己的服务器上运行 Agent，平台负责任务调度，按企业策略限制代码和运行数据的传输。

这对于未来企业级业务具有较高的价值。

##### 方向三：多 Agent 协同开发

在云端具备任务调度和独立执行环境后，可以进一步发展多 Agent 协作能力。

```mermaid
flowchart TD
    U[用户开发需求] --> P[Planner Agent]
    P --> A[前端 Agent]
    P --> B[后端 Agent]
    P --> C[测试 Agent]
    A --> R[Review Agent]
    B --> R
    C --> R
    R --> M[集成与冲突处理]
    M --> T[完整测试]
    T --> PR[生成 Pull Request]
```

目前项目已有子 Agent 委派能力，未来可以进一步扩展为跨进程、跨机器的任务协作。

每个 Agent 拥有独立的工作空间和上下文，通过任务依赖关系、Git 分支以及代码审查进行协同。

---

#### 六、建议的技术演进路线

我建议分四个阶段推进，避免当前项目过早引入复杂的分布式基础设施。

| 阶段 | 核心目标 | 主要工作 |
|---|---|---|
| Phase 1 | 核心架构解耦 | 抽象任务接口、会话存储、运行环境，完善 SDK |
| Phase 2 | 云端 MVP | FastAPI、独立沙箱、异步任务、Web 实时展示 |
| Phase 3 | 多用户平台 | PostgreSQL、任务队列、分布式 Worker、多租户隔离、用量计费 |
| Phase 4 | 企业级平台 | 弹性扩容、私有化部署、自托管 Worker、多 Agent 协作 |

##### 推荐的初期技术选型

考虑到当前项目以 Python 为主，可以继续使用 Python 技术生态。

| 技术领域 | 推荐方案 |
|---|---|
| API 服务 | FastAPI |
| 异步任务 | Celery / Dramatiq |
| 数据库 | PostgreSQL |
| 缓存与消息队列 | Redis |
| 实时通信 | SSE / WebSocket |
| 沙箱 | Docker 原型、托管云沙箱 |
| 文件存储 | S3 兼容对象存储 |
| 前端 | React + TypeScript |
| 后期集群调度 | Kubernetes |
| 可观测性 | OpenTelemetry + Prometheus |

初期采用模块化单体服务与独立 Worker 就足够了，后续根据实际并发量和资源瓶颈拆分服务。

---

#### 七、如果用于项目汇报或答辩，可以这样描述

##### 未来展望：从本地 Coding-Agent 向云端智能开发平台演进

> 当前 Li-Agent 采用分层模块化架构，将模型适配、Agent 核心循环、工具运行时与终端交互进行解耦，为后续多端接入和云端部署提供了基础。
>
> 未来计划进一步抽象 Agent 执行环境与会话存储接口，使同一套 Agent 核心能够运行在本地工作空间、容器以及远程云端沙箱中。同时，引入控制平面与执行平面分离的架构，通过异步任务队列和分布式 Worker 实现任务调度、并发执行与弹性扩容。
>
> 在安全性方面，通过独立沙箱、租户隔离、资源配额、权限审批及操作审计机制，降低云端代码执行带来的风险。
>
> 在产品层面，基于现有 SDK 和运行事件协议，进一步支持 Web 工作台、IDE 插件及远程任务管理，实现跨设备访问、后台自主编程、云端代码测试与 Pull Request 自动生成，并逐步探索多 Agent 协同开发和企业私有化部署。

**我认为 Li-Agent 最值得坚持的架构方向是“一套 Agent 核心，多种执行环境，多种交互入口”。**

这样既可以保留目前本地 CLI 产品的轻量化优势，也能够为未来云端 SaaS、企业私有化部署以及多 Agent 协作提供统一的技术基础。

---

## 02 Li-Agent 的产品定位

**提问**

> 本地终端编程助手，为什么你还是说的是助手而不是agent，是哪个文档还没有更新吗

**回答**

是我刚才的表述不准确，项目文档已经明确定位为 **Agent**。

我检查了当前仓库：

| 文档 | 当前表述 | 状态 |
|---|---|---|
| [README.md](../../../Li-Agent/README.md) | 终端编程 Agent | 已更新 |
| [产品说明书](../../../Li-Agent/docs/product/manual.md) | 终端编程 Agent | 已更新 |
| [架构设计](../../../Li-Agent/docs/design/architecture.md) | Pi Coding Agent 的终端产品 | 定位正确 |
| [功能清单](../../../Li-Agent/docs/product/features.md) | 助手职责 | 存在个别旧用词 |

其他地方出现的“助手消息”“助手回复”，主要对应模型协议中的 `assistant` 角色，属于技术术语。

从目前实现的能力来看，Li-Agent 已经具备完整的 Agent 特征：

- 自主决策与多轮执行循环（Agent Loop）
- 工具调用与执行结果反馈
- 上下文管理与持久化记忆
- 任务委派与 Sub-Agent
- 权限控制与人工审批
- 会话恢复与状态管理

因此，后续应当统一使用以下定位：

**当前定位：** 本地自主编程智能体（Local Coding Agent）。

**未来定位：** 支持分布式执行、多智能体协作及弹性扩展的云原生编程智能体平台（Cloud-Native Coding Agent Platform）。

未来展望的标题也应当表述为：

> **从本地 Coding Agent 到云原生多智能体开发平台的架构演进。**

---

## 03 云端的概念与应用场景

**提问**

> 我其实还是不是很了解云端这个概念是怎么回事？简单解释一下实际的应用场景

**回答**

你可以先把**云端理解成一台通过互联网访问、即使你关掉自己的电脑也能继续工作的远程计算机。**

对于你的 Li-Agent 来说，最直观的区别就是 **Agent 在哪里运行**。

#### 一、现在的本地 Agent

假设你现在使用 Li-Agent，输入：

> 帮我重构整个项目，并运行所有测试。

此时的执行过程是：

```text
你的 Mac
├── Li-Agent
├── 项目源代码
├── Python 运行环境
├── Shell 命令
└── 测试环境
       │
       ↓
云端大模型 API
```

虽然你调用的大模型已经在云端，但是 Agent 本身仍然运行在你的 Mac 上。

- 读取的是你电脑上的文件。
- 消耗的是你电脑的 CPU 和内存来执行测试。
- 修改的是你电脑上的代码。
- 你的电脑关机后，任务就会中断。

#### 二、未来的云端 Agent

假设你将 Li-Agent 部署到了云端服务器。

```text
你的 Mac / 手机 / 浏览器
          │
          │ 提交任务、查看进度
          ↓
┌──────────────────────────┐
│       云端服务器           │
│                          │
│  Li-Agent                │
│  项目源代码                │
│  独立运行环境              │
│  Shell 命令               │
│  测试环境                  │
└──────────────────────────┘
          │
          ↓
     大模型 API
```

此时，你的电脑只需要负责发送任务和接收结果。

即使你关机，云端的 Agent 依然可以继续工作。

#### 三、几个实际应用场景

##### 场景一：睡觉前安排开发任务

晚上 11 点，你准备睡觉了。

你给 Li-Agent 提交任务：

> 为我的项目补充单元测试，修复测试中发现的问题，并生成 PR。

然后关闭电脑。

云端 Agent 在后台完成：

1. 从 GitHub 拉取项目。
2. 分析现有代码。
3. 编写单元测试。
4. 运行测试并修复问题。
5. 创建 Pull Request。

第二天早上，你只需要审核代码。

##### 场景二：同时开发多个功能

假设你现在有三个需求。

- 开发用户登录功能。
- 优化数据库查询。
- 编写项目文档。

云端可以为三个任务分别创建独立的运行环境。

```text
              你
              │
        云端 Li-Agent
              │
     ┌────────┼────────┐
     ↓        ↓        ↓
  Agent A  Agent B  Agent C
  登录功能  数据库优化  项目文档
     ↓        ↓        ↓
   分支 A    分支 B    分支 C
```

三个 Agent 可以并行工作，最后由你审核并合并代码。

##### 场景三：通过手机进行开发

你正在外面吃饭，突然发现项目存在一个 Bug。

你打开手机上的 Li-Agent，输入：

> 检查用户登录失败的问题，修复后提交代码供我审核。

云端 Agent 就可以直接开始工作。

手机无需安装 Python、Git 或配置开发环境。

##### 场景四：将 Li-Agent 做成商业产品

假设未来有 1000 个用户使用你的 Li-Agent。

他们可以直接访问你的网站：

```text
用户 A ──┐
用户 B ──┤
用户 C ──┼──→ Li-Agent 云端平台
用户 D ──┤          │
用户 N ──┘          ├── 用户管理
                    ├── 任务调度
                    ├── 独立执行环境
                    ├── 模型调用
                    └── 用量计费
```

用户不需要安装你的 Python 项目，只需要注册账号、授权代码仓库、提交开发任务。

你可以按照订阅、Token 消耗或者计算资源使用量收费。

这就是一种 SaaS（软件即服务）商业模式。

#### 四、本地与云端的核心区别

| 对比项 | 本地 Agent | 云端 Agent |
|---|---|---|
| Agent 运行位置 | 用户电脑 | 云端服务器 |
| 代码存放位置 | 本地目录 | 云端工作空间 |
| 计算资源 | 用户电脑 | 云端计算资源 |
| 电脑关机后 | 任务中断 | 可继续运行 |
| 多任务并行 | 受本机资源限制 | 可动态扩容 |
| 多设备访问 | 需要额外配置 | 容易实现 |
| 使用成本 | 本地硬件及模型费用 | 额外产生服务器费用 |
| 数据安全 | 本地控制较强 | 需要额外的隔离和安全设计 |

#### 五、你的 Li-Agent 距离云端还有多远？

其实最简单的云端化非常容易理解。

你现在是在自己的 Mac 上运行：

```bash
li-agent run "帮我修复项目中的 Bug"
```

假如你购买一台云服务器，在上面安装 Li-Agent，拉取项目，然后通过 SSH 登录服务器，在持久后台会话中运行相同的命令。

**这就已经是最基础的云端 Agent 了。**

在此基础上逐步增加能力：

```text
第一阶段：在自己的 Mac 上运行 Agent
                ↓
第二阶段：在远程服务器上运行 Agent
                ↓
第三阶段：通过网页提交 Agent 任务
                ↓
第四阶段：支持多个用户同时使用
                ↓
第五阶段：自动分配计算资源与独立环境
                ↓
第六阶段：形成商业化云端 Agent 平台
```

所以，你现阶段完全可以继续完善 Li-Agent 的核心能力。

**云端化首先改变的是 Agent 的部署位置、运行方式和服务对象。现有的 Agent Loop、工具调用、上下文管理等核心能力依然具有复用价值。**

---

## 04 个人开发者的安全设计

**提问**

> 假如说是提供作为个人开发者所使用的，但是着重于安全设计，此时云端agent怎么搞

**回答**

如果你的目标是**面向个人开发者，提供一个以安全和隐私为核心的云端 Coding Agent**，我会优先考虑一种架构：

**用户拥有自己的执行环境，Li-Agent 提供云端任务管理与远程控制能力。**

这样既能享受云端 Agent 随时随地工作的便利，又能让用户掌握自己的代码和数据。

#### 一、首先明确，用户到底在担心什么？

假设你是一名独立开发者，正在开发一个尚未发布的商业项目。

当你使用云端 Agent 时，你可能会有以下顾虑：

| 安全问题 | 用户的担忧 |
|---|---|
| 源代码泄露 | 平台是否能够获取我的完整项目？ |
| API Key 泄露 | 平台是否能够获取我的模型密钥？ |
| GitHub 权限 | Agent 能否删除我的仓库或者修改主分支？ |
| 命令执行 | Agent 会不会误删文件或执行危险命令？ |
| 数据隐私 | 我的代码和对话是否会被长期保存？ |
| 恶意代码 | 项目中的第三方依赖是否会窃取我的信息？ |
| 费用失控 | Agent 陷入循环是否会一直消耗我的余额？ |

这些问题恰好可以成为 Li-Agent 未来的产品差异化方向。

---

#### 二、三种云端部署方案

##### 方案一：平台完全托管

```text
用户电脑
    │
    ▼
Li-Agent 云端平台
├── 用户源代码
├── Agent Runtime
├── API Key
├── 执行环境
└── 会话数据
```

用户授权 GitHub，平台拉取代码，在平台服务器上完成任务。

优点是使用方便，缺点是用户需要高度信任平台。

##### 方案二：用户自托管（推荐）

```text
用户手机 / 电脑
       │
       ▼
Li-Agent 云端平台
├── 身份认证
├── 任务调度
└── 设备管理
       │
       │ 加密通信
       ▼
用户自己的服务器
├── Li-Agent Worker
├── 私有源代码
├── API Key
├── 独立沙箱
└── 本地会话数据
```

用户可以使用自己的：

- 云服务器（VPS）
- Mac mini
- 家庭服务器
- NAS（具备相应运行能力）
- 闲置电脑

Li-Agent 平台主要负责远程任务管理，代码和密钥由用户自己的设备管理。

这类似于 GitHub Actions 的 Self-hosted Runner 思路。

##### 方案三：平台提供临时独立沙箱

```text
Li-Agent 云端平台
       │
       ├── 用户 A 临时虚拟机
       ├── 用户 B 临时虚拟机
       └── 用户 C 临时虚拟机
```

每次任务创建独立沙箱，任务完成后销毁，减少数据长期留存。

这种方式使用体验较好，但平台仍有管理底层基础设施的能力，用户需要信任平台的隔离和数据处理措施。

##### 三种方案对比

| 维度 | 完全托管 | 用户自托管 | 临时独立沙箱 |
|---|---|---|---|
| 使用便利性 | 高 | 中 | 高 |
| 用户数据控制权 | 较低 | 高 | 中 |
| 平台计算成本 | 高 | 低 | 较高 |
| 用户部署成本 | 低 | 较高 | 低 |
| 平台接触源代码的机会 | 高 | 可大幅降低 | 存在 |
| 初期开发复杂度 | 中 | 中 | 较高 |

**对于你目前的个人开发者项目，我最推荐从第二种方案入手。**

---

#### 三、我设想的 Li-Agent 安全云端架构

核心设计是将控制权、数据存储和代码执行分开。

```mermaid
flowchart TB
    subgraph Client["用户设备"]
        PC[电脑]
        Phone[手机]
        Web[Web 工作台]
    end

    subgraph Cloud["Li-Agent 云端控制中心"]
        Auth[身份认证]
        Device[设备管理]
        Task[任务调度]
        Relay[加密消息中转]
    end

    subgraph User["用户私有服务器"]
        Worker[Li-Agent Worker]
        Policy[权限与审批引擎]
        Secret[密钥管理]
        Session[会话存储]

        subgraph Sandbox["独立执行沙箱"]
            Code[项目代码副本]
            Shell[命令执行]
            Test[测试环境]
        end
    end

    PC & Phone & Web --> Auth
    Auth --> Device --> Task --> Relay
    Worker <-->|主动建立加密连接| Relay
    Worker --> Policy
    Worker --> Secret
    Worker --> Session
    Policy --> Sandbox
    Worker -->|受控模型请求| LLM[大模型服务]
```

在这个架构下，可以将平台的数据获取范围限制在设备状态、任务编号和运行状态等必要信息。

如果进一步采用端到端加密，并由用户设备独立管理密钥，平台还可以只中转加密的任务内容和执行结果。

不过，用户的代码片段仍可能随模型请求发送给第三方大模型服务。对此需要提供明确的数据发送策略，以及本地模型选项。

---

#### 四、实际使用起来是什么样的？

假设你有一台自己的 Mac mini，放在家里长期运行。

##### 第一步：绑定自己的设备

你在 Mac mini 上安装 Li-Agent，通过未来提供的命令绑定设备。

```bash
li-agent worker register
```

终端显示：

```text
Device: My-Mac-Mini
Status: Connected

Authorized workspace:
  ~/Projects/Li-Agent

Permissions:
  Read files       Allowed
  Edit files       Allowed
  Run tests        Allowed
  Git push         Approval required
  External network Restricted
```

Worker 主动连接云端，无需在家里的路由器上开放入站端口。

##### 第二步：通过手机提交任务

你在外面通过手机打开 Li-Agent。

```text
设备：My-Mac-Mini

项目：Li-Agent

任务：
检查当前项目的上下文压缩逻辑，
修复存在的问题并运行测试。

执行预算：$2
最长时间：30 分钟

[开始执行]
```

##### 第三步：Agent 在你自己的设备上工作

```text
✓ 创建独立工作空间
✓ 加载项目上下文
✓ 分析代码
✓ 修改相关文件
✓ 运行单元测试
✓ 生成代码差异

等待用户审核
```

##### 第四步：敏感操作需要人工审批

手机收到通知：

```text
Li-Agent 请求授权

操作：Git Push
目标：codex/fix-context
修改：3 个文件
新增：86 行
删除：21 行

[查看 Diff]

[拒绝]    [允许本次操作]
```

整个过程中，源代码主要保存在你自己的设备上。

当然，作为 Worker 的 Mac mini 需要保持开机和联网。如果想让所有个人设备都能关机，就可以把 Worker 部署在自己的 VPS 上。

---

#### 五、安全设计具体应该怎么做？

我认为 Li-Agent 应当重点设计以下六个安全机制。

##### 1. 最小权限原则

Agent 默认只能访问用户明确授权的项目。

```text
用户目录
├── Documents           ❌
├── Downloads           ❌
├── .ssh                ❌
├── .aws                ❌
├── Photos              ❌
└── Projects
    ├── Li-Agent        ✅
    ├── PrivateProject  ❌
    └── OtherProject    ❌
```

通过操作系统和沙箱强制执行访问限制，不能仅依靠系统提示词约束模型。

##### 2. 沙箱隔离

即使是用户自己的服务器，也需要考虑 Agent 执行错误命令、恶意依赖以及提示注入等问题。

建议每次任务使用独立的代码副本和执行沙箱。

```text
用户服务器
│
├── 原始项目
│
└── 临时沙箱
    ├── 项目副本
    ├── 独立依赖环境
    ├── 受限网络
    ├── CPU / 内存限制
    └── 执行时间限制
```

Agent 在沙箱中修改代码。任务失败可以直接丢弃沙箱，成功后由用户审核修改。

对于 Docker 方案，需要避免特权容器、宿主机敏感目录挂载以及 Docker Socket 暴露。[Docker 官方安全说明](https://docs.docker.com/engine/security/)

##### 3. 密钥与执行环境分离

这是非常重要的一点。

```text
Li-Agent Worker
├── 模型密钥管理
├── GitHub 授权管理
└── 模型请求代理
          │
          ▼
      执行沙箱
      ├── 源代码
      ├── Shell
      └── 测试工具
```

Shell 执行环境不直接获得长期 API Key。

Agent 需要调用模型时，通过 Worker 的受控接口完成请求。

GitHub 操作可以使用限定仓库、限定权限的短期令牌。例如 GitHub App 的安装访问令牌有效期为一小时。[GitHub 官方文档](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-an-installation-access-token-for-a-github-app)

##### 4. 分级权限审批

你目前已经实现了一部分权限审批机制，未来可以进一步扩展。

| 操作 | 建议默认策略 |
|---|---|
| 读取授权项目文件 | 自动允许 |
| 修改沙箱内普通代码 | 自动允许 |
| 在隔离环境运行测试 | 自动允许 |
| 安装第三方依赖 | 受控或审批 |
| 访问外部网络 | 默认限制 |
| Git Push | 人工审批 |
| 修改 CI/CD 配置 | 人工审批 |
| 部署生产环境 | 默认禁止 |
| 读取宿主机 SSH 私钥 | 禁止 |
| 删除用户原始项目 | 禁止 |

审批还应绑定具体任务、操作内容和代码版本，避免审批通过后实际执行内容发生变化。

##### 5. 防止云端平台被攻破后的风险

这一点是自托管模式特别需要考虑的。

假如未来你的 Li-Agent 云端平台被攻击，攻击者能否通过平台向所有用户的电脑下发任意命令？

如果能够做到，那么自托管同样存在很大的风险。

因此建议设计：

- 用户设备对任务进行签名。
- Worker 独立验证任务来源。
- 云端平台无法自行提高 Worker 权限。
- Worker 拒绝未经授权的任务。
- 支持设备解绑与密钥撤销。
- Worker 更新需要验证软件签名。
- 高风险操作由用户可信设备独立确认。

**最终的权限决定权应当掌握在用户自己的 Worker 上。**

##### 6. 资源与费用限制

对于个人开发者，经济损失也是安全问题。

例如未来可以提供以下配置：

```yaml
security:
  sandbox: true
  network: restricted
  allow_host_access: false

permissions:
  git_push: ask
  deploy: deny
  install_package: ask

limits:
  max_cost_usd: 2
  max_runtime_minutes: 30
  max_tool_calls: 100
  max_concurrent_tasks: 2
```

Worker 在每次调用前检查剩余预算，并结合模型服务商的额度限制控制费用。

---

#### 六、结合你当前项目，应该如何演进？

你现在的 Li-Agent 已经有不少可以复用的能力。

| 当前已有能力 | 未来扩展方向 |
|---|---|
| Agent Loop | 后台常驻 Worker |
| RPC | 远程任务通信协议 |
| RunEvent | 远程实时运行状态 |
| Session | 私有会话存储 |
| Approval | 跨设备安全审批 |
| Workspace | 隔离工作空间 |
| Tool Registry | 工具权限控制 |
| Plugin Runtime | 受限插件运行环境 |
| Budget | 任务资源与费用限制 |

建议按照下面的路线发展。

```text
Phase 1  本地 Coding Agent
         当前项目
              ↓
Phase 2  后台常驻 Worker
         支持脱离终端运行
              ↓
Phase 3  安全执行沙箱
         隔离文件、命令、网络与密钥
              ↓
Phase 4  远程设备管理
         支持手机、Web 提交任务
              ↓
Phase 5  加密通信与远程审批
         降低对云端平台的信任要求
              ↓
Phase 6  可选的托管云端沙箱
         服务没有自己服务器的用户
```

#### 七、我对 Li-Agent 未来产品定位的建议

我会将它定位为：

> **Li-Agent 是一款面向个人开发者、以隐私保护和用户自主控制为核心的 Coding Agent，支持本地运行、私有化部署与跨设备远程任务执行。**

未来可以形成三种产品形态：

| 产品 | 定位 |
|---|---|
| **Li-Agent Local** | 本地终端自主编程智能体 |
| **Li-Agent Worker** | 用户自主部署的后台执行节点 |
| **Li-Agent Cloud** | 远程任务管理、设备连接与安全审批平台 |

这条路线对于个人开发者创业也比较友好，因为初期大量的计算资源可以由用户自己的设备提供，你主要维护轻量级的云端控制服务。

我认为最有价值的产品理念是：

**让用户能够在任何地方使用自己的 Coding Agent，同时保留对代码、密钥、计算资源和执行权限的控制权。**

---

## 05 企业云端 Agent

**提问**

> 应该说是给企业用的在云端的agent，此时又是什么情况

**回答**

如果是面向企业的云端 Coding Agent，那么整个产品的定位就发生了变化。

**Li-Agent 可以从个人使用的编程智能体，发展为企业内部统一的 AI 研发平台。** 企业的所有研发人员都可以使用它，由企业统一管理计算资源、模型服务、代码权限及安全策略。

我认为这也是你的项目未来很有价值的一个发展方向。

#### 一、先通过一个真实的企业应用场景理解

假设一家公司拥有：

- 100 名研发人员
- 30 个代码仓库
- 自己的 GitLab
- 自己的测试服务器
- 自己的云服务器
- 统一采购的大模型 API

现在公司决定引入 Li-Agent。

企业可以将 Li-Agent 部署在自己的云服务器中，所有员工通过企业账号登录使用。

```text
               企业研发人员
        ┌─────────┼─────────┐
      前端工程师  后端工程师  测试工程师
        │         │         │
        └─────────┼─────────┘
                  ▼
        Li-Agent 企业云端平台
                  │
       ┌──────────┼──────────┐
       ▼          ▼          ▼
    Agent A    Agent B    Agent C
    前端任务    后端任务    测试任务
       │          │          │
       ▼          ▼          ▼
     前端仓库    后端仓库    测试仓库
```

每个研发人员都可以提交任务，Agent 在云端独立执行。

员工无需在自己的电脑上安装完整的开发环境，也无需单独配置公司的模型密钥。

---

#### 二、企业实际会怎么使用？

##### 场景一：自动处理研发工单

假设测试人员在 Jira 上提交一个 Bug。

> 用户连续登录失败五次后，账号锁定机制未生效。

传统情况下，需要开发人员领取任务、分析代码、修复问题、编写测试并提交代码。

引入云端 Agent 后，可以形成以下工作流程：

```mermaid
flowchart TD
    A[测试人员提交 Bug] --> B[开发人员分配给 Li-Agent]
    B --> C[云端创建独立沙箱]
    C --> D[拉取对应项目代码]
    D --> E[分析问题及相关代码]
    E --> F[修改代码]
    F --> G[运行单元测试]
    G --> H{测试是否通过}
    H -->|否且未超预算| E
    H -->|是| I[创建 Merge Request]
    I --> J[开发人员 Code Review]
    J --> K[人工合并代码]
```

开发人员主要负责需求确认和结果审核。

##### 场景二：大规模代码维护

假设公司有 50 个微服务项目，现在需要统一升级某个公共 SDK。

企业可以提交一个统一任务：

> 将所有使用 SDK 2.0 的项目升级到 SDK 3.0，并完成兼容性修改和测试。

云端平台可以根据可用资源分批并行执行。

```text
                 升级 SDK
                    │
              云端任务调度器
                    │
    ┌────────┬──────┼──────┬────────┐
    ▼        ▼      ▼      ▼        ▼
 Agent 1  Agent 2  Agent 3  ...  Agent 50
    │        │      │               │
 用户服务  订单服务  支付服务       消息服务
```

最终生成各个项目的修改记录、测试报告和合并请求。

这就是云端 Agent 相比单机运行非常明显的扩展优势。

##### 场景三：自动化 Code Review

当员工向 GitLab 提交代码时，自动触发 Li-Agent。

```text
开发人员提交 Merge Request
             ↓
     GitLab Webhook
             ↓
       Li-Agent Cloud
             ↓
     ├── 检查代码规范
     ├── 分析潜在 Bug
     ├── 检查测试覆盖情况
     ├── 分析代码变更影响
     └── 生成 Review 建议
             ↓
       返回审查报告
```

整个过程可以自动完成，最终由团队成员决定是否采纳建议。

##### 场景四：新人快速熟悉企业项目

新员工入职后，可以直接询问：

> 帮我分析公司的订单系统，解释从创建订单到支付成功的完整调用链。

Agent 根据该员工拥有的仓库访问权限，读取相关代码，分析调用关系，生成说明。

这时 Li-Agent 还承担了企业内部代码知识查询的角色。

---

#### 三、企业云端 Agent 到底部署在哪里？

这里有一个非常重要的概念。

**云端部署并不意味着企业必须把源代码交给你的服务器。**

企业级产品通常可以提供三种部署模式。

| 部署方式 | 服务器归属 | 数据控制权 | 目标客户 |
|---|---|---|---|
| SaaS 公有云 | Li-Agent 服务商 | 平台与企业共同管理 | 中小型团队 |
| 私有化部署 | 企业自己的服务器或云账号 | 企业 | 对数据安全要求较高的企业 |
| 混合云部署 | 平台管理服务 + 企业执行节点 | 企业控制主要研发数据 | 中大型研发团队 |

##### 方案一：SaaS 公有云

类似于企业购买一个在线软件服务。

```text
企业 A ──┐
企业 B ──┼──→ Li-Agent 云平台
企业 C ──┘        │
                 ├── 企业 A 隔离环境
                 ├── 企业 B 隔离环境
                 └── 企业 C 隔离环境
```

由你负责服务器维护、版本升级及计算资源调度。

##### 方案二：企业私有化部署（安全导向推荐）

```text
┌────────────── 企业私有网络 ──────────────┐
│                                         │
│  企业员工                                │
│     │                                   │
│     ▼                                   │
│  Li-Agent 企业平台                       │
│     │                                   │
│     ├── 企业 GitLab                      │
│     ├── 企业模型服务                      │
│     ├── 企业数据库                        │
│     ├── Agent 执行集群                    │
│     └── 安全审计系统                      │
│                                         │
└─────────────────────────────────────────┘
```

企业购买你的软件，部署在自己的服务器、阿里云、腾讯云或者 AWS 私有网络中。

如果模型、依赖源和其他服务也全部在企业内部，并严格控制网络出口，便可以实现研发数据留在企业网络内。

你作为 Li-Agent 的开发者，主要负责提供软件、版本更新和技术支持。

##### 方案三：混合云部署

```text
┌──────── Li-Agent 服务商 ────────┐
│                                │
│  设备管理 / 任务管理 / 版本管理   │
│                                │
└───────────────┬────────────────┘
                │ 加密通信
┌───────────────┴────────────────┐
│          企业私有网络            │
│                                │
│  Agent Worker                  │
│  企业代码仓库                    │
│  私有模型服务                    │
│  安全执行沙箱                    │
│                                │
└────────────────────────────────┘
```

平台负责管理，企业负责执行。具体哪些任务内容、日志和元数据可以经过平台，需要由企业策略决定。

---

#### 四、企业级 Li-Agent 的整体技术架构

如果以企业私有化部署作为目标，我会这样设计。

```mermaid
flowchart TB
    subgraph L1["接入层"]
        A[Web 工作台]
        B[CLI]
        C[IDE 插件]
        D[GitLab / Jira]
    end

    subgraph L2["企业控制平面"]
        E[API Gateway]
        F[企业身份认证 SSO]
        G[权限管理 RBAC]
        H[任务管理]
        I[审批中心]
        J[安全审计]
    end

    subgraph L3["任务调度层"]
        K[任务队列]
        L[资源调度器]
        M[预算与并发控制]
    end

    subgraph L4["Agent 执行集群"]
        N[Li-Agent Worker 1]
        O[Li-Agent Worker 2]
        P[Li-Agent Worker N]
        Q[独立沙箱 1]
        R[独立沙箱 2]
        S[独立沙箱 N]
    end

    subgraph L5["企业基础设施"]
        T[企业 GitLab]
        U[统一模型网关]
        V[(PostgreSQL)]
        W[内部依赖仓库]
        X[密钥管理服务]
    end

    A & B & C & D --> E
    E --> F --> G --> H
    H --> I & J
    H --> K --> L
    M --> L
    L --> N & O & P
    N --> Q
    O --> R
    P --> S
    Q & R & S --> W
    N & O & P --> U
    H --> V
    G --> T
    H --> X
```

你当前开发的 Li-Agent 核心，未来主要位于其中的 **Agent 执行集群**。

这意味着你现在完成的 Agent Loop、上下文管理、工具系统、Skills、插件系统等，依然是整个企业平台的核心能力。

---

#### 五、企业最关注的安全设计

企业级 Agent 需要重点解决一个问题：

**如何保证 Agent 只能代表特定员工，在授权范围内执行特定任务？**

##### 1. 企业身份认证与权限继承

员工通过企业统一身份系统登录，Agent 根据员工身份获取相应权限。

假设公司存在以下权限划分：

| 用户 | 前端仓库 | 用户服务 | 支付系统 | 生产环境 |
|---|---|---|---|---|
| 前端工程师 | 读写 | 只读 | 禁止 | 禁止 |
| 后端工程师 | 只读 | 读写 | 只读 | 禁止 |
| 测试工程师 | 只读 | 只读 | 禁止 | 禁止 |
| 运维工程师 | 只读 | 只读 | 只读 | 审批 |

即使前端工程师向 Agent 输入：

> 帮我获取支付系统的全部代码。

系统也必须在权限层直接拒绝。

建议采用以下权限计算原则：

```text
Agent 实际权限
    =
员工自身权限
    ∩
企业安全策略
    ∩
当前任务授权范围
    ∩
沙箱允许的能力
```

##### 2. 任务级沙箱隔离

每个 Agent 任务都在独立环境中运行。

```text
企业云端执行集群
│
├── Sandbox 001
│   ├── 员工 A
│   ├── 前端项目
│   └── 2 CPU / 4 GB
│
├── Sandbox 002
│   ├── 员工 B
│   ├── 后端项目
│   └── 4 CPU / 8 GB
│
└── Sandbox 003
    ├── 员工 C
    ├── 测试项目
    └── 2 CPU / 4 GB
```

各任务之间默认禁止互相访问，任务结束后回收计算资源。

对于需要执行不受信任代码的环境，可以考虑 gVisor、Kata Containers 或独立虚拟机等更强的隔离方案。[Kubernetes 官方多租户安全说明](https://kubernetes.io/docs/concepts/security/multi-tenancy/)

##### 3. 企业数据防泄露

假设 Agent 获取到了公司的核心源代码，下一步调用第三方大模型 API，就可能涉及代码外发。

因此需要统一模型网关。

```text
Li-Agent
    │
    ▼
企业模型网关
    │
    ├── 身份与权限检查
    ├── 数据分级
    ├── 敏感信息检测
    ├── 模型访问策略
    └── Token 用量统计
    │
    ├── 企业私有模型
    └── 企业批准的外部模型
```

例如企业可以设置：

| 数据类型 | 允许使用的模型 |
|---|---|
| 开源项目 | 企业批准的外部模型 |
| 普通内部项目 | 企业指定模型 |
| 核心商业代码 | 企业内部模型 |
| 密钥、生产凭据 | 禁止发送 |

同时还需要限制沙箱的网络出口，避免 Agent 通过 Shell、插件或其他工具绕过模型网关传输数据。

##### 4. 全链路安全审计

企业管理员需要能够回答：

- 谁发起了任务？
- Agent 访问了哪些仓库？
- 修改了哪些文件？
- 执行了哪些命令？
- 哪些敏感操作获得了审批？
- 使用了哪个模型？
- 消耗了多少费用？

例如：

```text
09:00  张三创建任务 TASK-1024
09:01  获取 order-service 临时只读授权
09:02  创建独立沙箱
09:03  读取 OrderService.java
09:05  修改订单校验逻辑
09:06  执行单元测试
09:08  申请提交代码
09:10  李四审批通过
09:11  创建 Merge Request
09:12  销毁沙箱
```

审计日志应当防篡改、限制访问并设置保留期限，同时避免完整记录密钥和不必要的源代码内容。

##### 5. 人工审批与职责分离

即使 Agent 完成了整个开发任务，也不能直接获得无限制的生产操作权限。

| 操作 | 建议审批策略 |
|---|---|
| 阅读授权代码 | 自动执行 |
| 修改临时代码副本 | 自动执行 |
| 运行隔离测试 | 自动执行 |
| 创建普通开发分支 | 按项目策略执行 |
| 创建 MR | 按项目策略执行 |
| 合并主分支 | 人工审核 |
| 修改 CI/CD 配置 | 专项审批 |
| 修改生产数据库 | 默认禁止 |
| 生产环境发布 | 独立发布流程审批 |

---

#### 六、为什么企业云端 Agent 需要考虑扩展性？

假设公司从 10 人发展到 1000 人。

如果所有 Agent 都运行在同一个服务器进程中，很容易出现：

- 计算资源不足。
- 多个任务互相干扰。
- 工作空间发生冲突。
- 会话状态混乱。
- 单点故障。
- 模型请求超过限额。

因此需要将 Agent 设计成可以独立调度的执行单元。

```text
10 人团队
└── 2 个 Worker

100 人团队
└── 20 个 Worker

1000 人团队
└── 200 个 Worker
```

以上数量仅为示意，实际规模取决于并发任务和资源消耗。

任务增加时，调度器自动增加 Worker；任务减少时，回收空闲资源。

这就是**水平扩展与弹性伸缩**。

---

#### 七、回到你现在的 Li-Agent 项目

你当前的项目与未来企业级平台之间，可以形成这样的演进关系。

| 当前项目模块 | 企业级扩展方向 |
|---|---|
| `agent_ai` | 企业统一模型网关 |
| `agent_core` | 分布式 Agent 执行引擎 |
| `harness` | 云端运行环境与沙箱适配 |
| `tools` | 企业权限约束下的工具执行 |
| `Session` | 分布式会话持久化 |
| `Approval` | 企业审批工作流 |
| `RunEvent` | 实时监控与审计事件 |
| `RPC / SDK` | 企业开放 API |
| `Skills` | 企业研发规范与知识复用 |
| `Plugin Runtime` | 企业内部工具生态 |
| `Sub-Agent` | 分布式多智能体协作 |

从架构层面，我建议未来逐步形成三个独立的产品组件。

```text
Li-Agent
│
├── Li-Agent Core
│   ├── Agent Loop
│   ├── Context
│   ├── Tools
│   ├── Skills
│   └── Session
│
├── Li-Agent Worker
│   ├── 任务执行
│   ├── 沙箱管理
│   ├── 权限控制
│   └── 运行状态上报
│
└── Li-Agent Enterprise
    ├── 企业身份认证
    ├── 项目管理
    ├── 任务调度
    ├── 模型网关
    ├── 审批中心
    ├── 安全审计
    └── Web 工作台
```

这些属于未来规划，当前仓库尚未实现完整的企业云端平台。

#### 八、如果作为项目未来展望

我建议你将未来展望归纳成四个核心方向。

| 方向 | 技术目标 |
|---|---|
| **云端化** | 实现 Agent 远程执行、异步任务与跨设备访问 |
| **分布式化** | 实现 Worker 水平扩展、任务调度与弹性资源管理 |
| **企业级安全** | 实现身份认证、权限继承、沙箱隔离、数据保护与安全审计 |
| **平台化** | 集成 GitLab、Jira、CI/CD 和企业内部研发工具 |

可以在项目汇报中这样表述：

> 未来，Li-Agent 将进一步向企业级云端智能研发平台演进。基于现有模块化 Agent 架构，通过分离控制平面与执行平面，实现 Agent 运行环境的独立部署、分布式任务调度及计算资源的弹性扩展。
>
> 针对企业研发场景中的数据安全与权限管理需求，平台将支持私有化部署，引入统一身份认证、细粒度权限控制、任务级沙箱隔离、模型访问管控和全链路安全审计机制，并与企业现有的代码仓库、工单系统及 CI/CD 流程深度集成，逐步实现从需求分析、代码生成到测试验证和代码审查的智能化研发流程。

**如果让我为你的项目选择一个最值得深入研究的方向，我会选择“面向企业私有化部署的安全可扩展 Coding Agent 架构”。**

这个方向能够将你目前已有的 Agent 核心能力，与分布式系统、云计算、权限管理、沙箱隔离和企业研发工程化结合起来，也具有比较明确的商业应用场景。

---

## 06 从项目目录看云端化

**提问**

> 假如说我这个agent需要进行云端化，那如何进行扩展，从项目目录来进行讨论

**回答**

结合你当前 Li-Agent 的项目目录，我建议从**架构演进和模块解耦**的角度来讨论云端化。

假设未来 Li-Agent 要支持企业私有化部署、多人并发使用、云端任务执行和企业级安全管理，那么需要考虑三个问题：

- 当前哪些模块可以直接复用？
- 当前哪些模块需要进行抽象和重构？
- 云端化需要新增哪些模块？

#### 一、分析当前项目架构

你目前的项目目录已经具有比较清晰的分层结构。

```text
Li-Agent/
├── src/
│   ├── agent_ai/                  # 模型适配层
│   ├── agent_core/                # Agent 核心引擎
│   └── coding_agent/              # 编程 Agent 应用层
│       ├── app.py                 # 应用执行入口
│       ├── sdk.py                 # SDK 接口
│       ├── config.py              # 配置管理
│       ├── builtin/               # 内置插件
│       ├── cli/                   # 终端交互
│       ├── core/                  # 会话、上下文、安全
│       ├── harness/               # 运行环境与工具装配
│       ├── plugin_runtime/        # 插件运行时
│       ├── prompts/               # 提示词
│       └── tools/                 # 工具实现
├── tests/
├── evals/
├── docs/
└── pyproject.toml
```

当前的整体调用关系可以简化为：

```mermaid
flowchart TD
    CLI[cli / rpc] --> APP[app.py]
    SDK[sdk.py] --> APP
    APP --> CORE[core]
    APP --> HARNESS[harness]
    APP --> LOOP[agent_core]
    LOOP --> AI[agent_ai]
    HARNESS --> TOOLS[tools]
    HARNESS --> PLUGIN[plugin_runtime]
    TOOLS --> LOCAL[本地操作系统与文件系统]
```

目前 Agent 的执行生命周期主要由本地应用进程驱动。

未来云端化需要引入一个新的运行宿主，让云端服务也能够驱动相同的 Agent 核心。

---

### 二、云端化后的项目目录设计

我建议继续采用 **Monorepo（单仓库多模块）** 的方式，在现有三个顶层 Python 包旁边增加云端相关模块。

以下是目标架构设计，新增目录尚未实现。

```text
Li-Agent/
├── src/
│   │
│   ├── agent_ai/                      # 已有：模型适配层
│   ├── agent_core/                    # 已有：Agent 核心引擎
│   ├── coding_agent/                  # 已有：编程 Agent 应用层
│   │
│   ├── agent_protocol/                # 新增：云端通信协议
│   │   ├── tasks.py
│   │   ├── events.py
│   │   ├── approvals.py
│   │   └── results.py
│   │
│   ├── agent_server/                  # 新增：云端控制服务
│   │   ├── main.py
│   │   ├── api/
│   │   ├── auth/
│   │   ├── services/
│   │   ├── scheduler/
│   │   ├── storage/
│   │   ├── security/
│   │   └── integrations/
│   │
│   ├── agent_worker/                  # 新增：云端执行节点
│   │   ├── main.py
│   │   ├── executor.py
│   │   ├── runner.py
│   │   ├── workspace.py
│   │   ├── heartbeat.py
│   │   └── reporter.py
│   │
│   └── agent_sandbox/                 # 新增：安全沙箱
│       ├── base.py
│       ├── docker.py
│       ├── kubernetes.py
│       ├── policy.py
│       └── manager.py
│
├── web/                               # 新增：Web 前端
│   ├── src/
│   └── package.json
│
├── deploy/                            # 新增：部署配置
│   ├── docker/
│   ├── compose/
│   └── kubernetes/
│
├── migrations/                        # 新增：数据库迁移
├── tests/
├── evals/
├── docs/
└── pyproject.toml
```

整个系统形成以下几个主要模块。

| 模块 | 职责 | 是否已有 |
|---|---|---|
| `agent_ai` | 如何调用模型 | ✅ |
| `agent_core` | Agent 如何思考和执行 | ✅ |
| `coding_agent` | Agent 如何完成编程任务 | ✅ |
| `agent_protocol` | 云端各组件如何通信 | 新增 |
| `agent_server` | 谁可以提交什么任务 | 新增 |
| `agent_worker` | 谁来负责运行任务 | 新增 |
| `agent_sandbox` | Agent 在什么环境中执行 | 新增 |
| `web` | 用户如何远程使用 Agent | 新增 |

这里最重要的设计原则是保证现有本地 CLI 仍然可以独立运行，无需安装数据库、任务队列和云端服务。

---

### 三、现有模块应该如何扩展？

#### 3.1 agent_ai —— 模型适配层

当前模块负责不同模型供应商的调用、请求重试、Token 计算等工作。

未来企业云端化后，需要考虑：

- 企业统一采购的模型 API。
- 不同部门具有不同的模型访问权限。
- 不同用户的 Token 消耗统计。
- 敏感项目禁止调用外部模型。
- 企业私有模型接入。

建议保留现有 `agent_ai` 的模型适配职责，将企业级模型治理放在独立的服务模块中。

```text
agent_server/
└── services/
    └── model_gateway/
        ├── router.py              # 模型路由
        ├── quota.py               # 配额管理
        ├── usage.py               # 用量统计
        ├── policy.py              # 模型访问策略
        └── credentials.py         # 模型凭据管理
```

整体调用关系为：

```text
Agent Runtime
      │
      ▼
   agent_ai
      │
      ▼
企业模型网关
      │
      ├── DeepSeek
      ├── OpenAI
      ├── Anthropic
      └── 企业私有模型
```

现有模型适配能力可以继续复用，企业模型网关集中管理真实供应商密钥。

---

#### 3.2 agent_core —— 核心引擎尽量保持稳定

当前 [agent_core](../../../Li-Agent/src/agent_core) 的目录结构为：

```text
agent_core/
├── events.py
├── loop.py
├── state.py
└── tools.py
```

这是整个项目中最值得保持独立的模块。

它主要负责：

- Agent Loop
- 模型推理
- 工具调用
- 状态推进
- 运行事件

无论是在本地还是云端，Agent 的基本执行逻辑都是一致的。

```text
          agent_core
               │
       ┌───────┴───────┐
       ▼               ▼
    本地 CLI        云端 Worker
```

我不建议在这里直接添加：

```text
FastAPI
Redis
PostgreSQL
Docker
企业用户认证
Kubernetes
```

这些都属于外围基础设施。

保持 `agent_core` 的独立性，是未来整个项目具备扩展性的关键。

---

#### 3.3 coding_agent/harness —— 云端化的重要扩展点

当前目录：

```text
coding_agent/harness/
├── builder.py
├── capabilities.py
├── delegation.py
├── preset.py
├── runtime.py
├── tool_registry.py
└── workspace.py
```

这个模块已经承担了 Agent 运行环境的装配职责，非常适合进一步扩展。

例如当前的 [runtime.py](../../../Li-Agent/src/coding_agent/harness/runtime.py) 会通过工作空间、Shell 路径、配置和权限等参数构建工具注册表。

未来可以逐步增加运行环境抽象。

```text
coding_agent/harness/
├── builder.py
├── capabilities.py
├── delegation.py
├── preset.py
├── runtime.py
├── tool_registry.py
├── workspace.py
│
└── environment/                    # 新增
    ├── base.py                     # 环境接口
    ├── local.py                    # 本地环境
    └── remote.py                   # 远程环境
```

例如定义统一的接口：

```python
class ExecutionEnvironment(Protocol):

    async def read_file(self, path: str) -> str:
        ...

    async def write_file(
        self,
        path: str,
        content: str,
    ) -> None:
        ...

    async def execute(
        self,
        command: str,
    ) -> CommandResult:
        ...
```

让上层工具通过统一接口访问执行环境。

不过这里存在两种技术路线。

| 路线 | 实现方式 | 改造成本 |
|---|---|---|
| 整体沙箱化 | 将完整 Agent Runtime 放入沙箱运行 | 较低 |
| 工具远程化 | Agent 在外部运行，文件及 Shell 工具通过远程接口执行 | 较高 |

**我更推荐第一阶段采用整体沙箱化。**

因为你现有的文件读取、搜索、Shell、工作区绑定等功能已经比较完善。把整个 Agent 放入独立执行环境，可以大幅减少现有代码的修改。

后续需要更强的密钥隔离和远程执行能力时，再逐步引入第二种路线。

---

#### 3.4 coding_agent/core/session.py —— 会话存储抽象

这是目前项目云端化需要重点考虑的另一个地方。

当前的 [session.py](../../../Li-Agent/src/coding_agent/core/session.py) 依赖本地文件系统、会话快照以及进程锁。

单机情况下没有问题，但如果存在多个 Worker，就会出现这种情况：

```text
Worker A
└── 创建会话 session-001

Worker B
└── 尝试恢复 session-001
       └── 无法访问 Worker A 的本地文件
```

长期来看，建议将会话存储逐渐抽象。

```text
coding_agent/core/
├── session.py                    # 保留兼容入口
│
└── session_storage/
    ├── base.py                   # 存储接口
    ├── filesystem.py             # 本地文件存储
    └── locking.py                # 锁与并发控制接口

agent_server/storage/
└── sessions.py                   # 云端存储实现
```

概念上形成：

```text
              SessionStore 接口
                     │
         ┌───────────┴───────────┐
         ▼                       ▼
 FileSessionStore        DatabaseSessionStore
         │                       │
    本地文件系统               PostgreSQL
```

你目前的 [app.py](../../../Li-Agent/src/coding_agent/app.py) 已经为此提供了一定的扩展基础。

例如现有的 `run_task()` 支持传入：

```python
async def run_task(
    task: str,
    config: Config,
    *,
    store: SessionStore | None = None,
    on_event: EventHook | None = None,
    ...
):
```

这意味着应用层已经提供了存储对象的注入入口。

但是当前的 `SessionStore` 仍然是具体实现，[sdk.py](../../../Li-Agent/src/coding_agent/sdk.py) 也会直接创建基于本地目录的存储对象。未来需要进一步抽象相关接口和创建逻辑。

第一阶段也可以让每个云端任务拥有独立的持久化工作卷，继续使用原有 SessionStore，后续再实现跨节点恢复。

---

### 四、新增 agent_server —— 云端控制中心

这是未来云端业务最主要的新增模块之一。

```text
agent_server/
├── main.py                       # 服务启动入口
├── config.py                     # 服务端配置
│
├── api/
│   └── v1/
│       ├── tasks.py              # 任务接口
│       ├── sessions.py           # 会话接口
│       ├── projects.py           # 项目接口
│       ├── approvals.py          # 审批接口
│       ├── events.py             # 实时事件
│       └── workers.py            # Worker 管理
│
├── auth/
│   ├── identity.py               # 身份认证
│   ├── rbac.py                   # 角色权限
│   └── sso.py                    # 企业单点登录
│
├── services/
│   ├── task_service.py
│   ├── session_service.py
│   ├── approval_service.py
│   ├── project_service.py
│   └── usage_service.py
│
├── scheduler/
│   ├── queue.py                  # 任务队列
│   ├── dispatcher.py             # 任务分发
│   ├── lease.py                  # 任务租约
│   └── recovery.py               # 异常恢复
│
├── storage/
│   ├── database.py
│   ├── models.py
│   ├── repositories.py
│   └── artifacts.py
│
├── security/
│   ├── audit.py                  # 审计日志
│   ├── policy.py                 # 企业安全策略
│   ├── secrets.py                # 密钥管理
│   └── redaction.py              # 敏感数据脱敏
│
└── integrations/
    ├── github.py
    ├── gitlab.py
    └── jira.py
```

##### 它具体负责什么？

假设用户在 Web 页面输入：

> 帮我修复订单系统的单元测试。

前端向服务端提交请求。

```http
POST /api/v1/tasks
```

```json
{
  "project_id": "order-service",
  "instruction": "修复订单系统的单元测试",
  "branch": "develop"
}
```

`agent_server` 随后执行：

```text
验证员工身份
      ↓
检查项目访问权限
      ↓
确定允许使用的模型
      ↓
检查预算与并发限制
      ↓
创建任务记录
      ↓
将任务加入队列
      ↓
返回 task_id
```

实际的 Agent 任务交给 Worker 执行。

这样即使某个 Agent 任务需要运行两个小时，也不会长期占用 API 请求。

---

### 五、新增 agent_worker —— Agent 执行节点

这是连接你现有项目与云端平台的关键模块。

```text
agent_worker/
├── main.py                 # Worker 启动
├── consumer.py             # 消费任务队列
├── executor.py             # 管理任务执行生命周期
├── runner.py               # 调用现有 Agent
├── workspace.py            # 创建任务工作空间
├── heartbeat.py            # Worker 心跳
├── reporter.py             # 上报运行事件
├── checkpoint.py           # 保存执行状态
└── cleanup.py              # 回收资源
```

Worker 的工作流程：

```mermaid
flowchart TD
    A[获取云端任务] --> B[检查任务授权]
    B --> C[创建任务沙箱]
    C --> D[准备项目代码]
    D --> E[启动沙箱内 Runner]
    E --> F[复用 coding_agent.sdk]
    F --> G[执行 Agent Loop]
    G --> H[上报 RunEvent]
    H --> I[保存结果与代码 Diff]
    I --> J[回收沙箱资源]
```

你目前已经有了一个非常适合复用的入口：

[sdk.py](../../../Li-Agent/src/coding_agent/sdk.py)

其中的 `AgentSession` 已经支持：

```python
session = AgentSession(config)

session.subscribe(callback)

state = await session.submit(task)

state = await session.resume()

session.cancel()
```

未来沙箱中的 `runner.py` 可以采用这样的形式：

```python
from coding_agent.sdk import AgentSession


async def execute_task(task, config, reporter):
    session = AgentSession(config)

    unsubscribe = session.subscribe(
        reporter.publish
    )

    try:
        state = await session.submit(
            task.instruction
        )

        return state

    finally:
        unsubscribe()
```

以上为简化的设计示例。

你可以看到，Worker 能够直接复用当前 Agent 的执行能力。

不需要重新实现一遍 Agent Loop。

---

### 六、新增 agent_sandbox —— 企业安全执行环境

由于你比较重视安全设计，我建议将沙箱管理作为独立模块。

```text
agent_sandbox/
├── base.py                       # 沙箱生命周期接口
├── manager.py                    # 沙箱管理
├── policy.py                     # 沙箱安全策略
├── resources.py                  # CPU、内存及磁盘限制
├── network.py                    # 网络访问策略
├── filesystem.py                 # 文件系统隔离
│
└── providers/
    ├── docker.py
    ├── kubernetes.py
    └── microvm.py
```

可以定义统一的沙箱生命周期接口。

```python
class SandboxProvider(Protocol):

    async def create(
        self,
        spec: SandboxSpec,
    ) -> Sandbox:
        ...

    async def start(
        self,
        sandbox_id: str,
    ) -> None:
        ...

    async def stop(
        self,
        sandbox_id: str,
    ) -> None:
        ...

    async def destroy(
        self,
        sandbox_id: str,
    ) -> None:
        ...
```

未来可以根据实际部署环境替换沙箱实现。

```text
             SandboxProvider
                    │
       ┌────────────┼────────────┐
       ▼            ▼            ▼
    Docker      Kubernetes     MicroVM
    开发验证      集群调度       强隔离
```

需要注意，Kubernetes 本身主要负责容器编排，具体隔离强度还取决于容器运行时及安全配置。

##### 安全边界设计

```text
┌──────────── 可信管理环境 ────────────┐
│                                     │
│  Agent Worker                       │
│  沙箱管理器                          │
│  企业授权服务                        │
│  模型密钥管理                        │
│                                     │
│   ┌──────── 隔离沙箱 ──────────┐     │
│   │                           │     │
│   │  Agent Runner             │     │
│   │  coding_agent             │     │
│   │  agent_core               │     │
│   │  项目代码副本              │     │
│   │  Shell / 测试环境          │     │
│   │                           │     │
│   └───────────────────────────┘     │
└─────────────────────────────────────┘
```

沙箱中的 Agent 不应获得宿主机管理权限、Docker Socket、长期 Git 凭据和企业模型服务的真实长期密钥。

---

### 七、新增 agent_protocol —— 统一通信协议

你当前已经具备：

- [agent_core/events.py](../../../Li-Agent/src/agent_core/events.py)
- [cli/rpc.py](../../../Li-Agent/src/coding_agent/cli/rpc.py)
- [cli/rpc_tcp.py](../../../Li-Agent/src/coding_agent/cli/rpc_tcp.py)
- [cli/json_events.py](../../../Li-Agent/src/coding_agent/cli/json_events.py)

这些都是未来云端化的良好基础。

尤其是已经实现的 `RunEvent`。

未来可以新增：

```text
agent_protocol/
├── tasks.py                 # 任务描述
├── events.py                # 云端事件封装
├── approvals.py             # 审批消息
├── results.py               # 执行结果
├── workers.py               # Worker 状态
└── version.py               # 协议版本
```

例如将当前的运行事件封装成云端事件。

```python
@dataclass
class CloudEvent:
    task_id: str
    session_id: str
    worker_id: str
    sequence: int
    event: RunEvent
```

这样就能够形成统一的事件流。

```text
                  RunEvent
                      │
        ┌─────────────┼─────────────┐
        ▼             ▼             ▼
    CLI Render     Local RPC    CloudEvent
                                    │
                         ┌──────────┼──────────┐
                         ▼          ▼          ▼
                      Web 页面    事件存储    审计系统
```

目前的 RunEvent 是即时通知，尚不支持持久化与历史回放。云端服务还需要独立保存可靠的任务状态和审批记录，避免事件订阅失败导致任务状态丢失。

另外，当前 TCP RPC 明确限定本机回环地址，云端服务应新增具有企业认证、授权和访问控制的 API 层，保留现有 RPC 的本地使用定位。

---

### 八、扩展现有 CLI，使其支持云端模式

未来你的 CLI 依然可以作为企业云端 Agent 的客户端。

```text
coding_agent/cli/
├── main.py
├── chat.py
├── rpc.py
├── rpc_tcp.py
├── render.py
│
└── cloud/                     # 新增
    ├── client.py              # 云端 API 客户端
    ├── login.py               # 企业登录
    ├── tasks.py               # 任务管理
    ├── logs.py                # 运行日志
    └── approvals.py           # 远程审批
```

用户可以自由选择本地运行和云端运行。

```bash
# 本地执行
li-agent run "修复测试"

# 登录企业平台
li-agent cloud login

# 提交云端任务
li-agent cloud run "修复测试"

# 查看云端任务
li-agent cloud tasks

# 查看实时执行过程
li-agent cloud logs task-1024

# 查看审批请求
li-agent cloud approvals
```

这些是未来规划的命令。

现有 CLI 的渲染、Diff 展示、事件处理等能力也可以继续复用。

---

### 九、最终整体架构

将前面的项目目录组合起来，可以得到以下架构。

```mermaid
flowchart TB
    subgraph Client["客户端"]
        CLI[coding_agent.cli]
        WEB[web]
        IDE[IDE Plugin]
    end

    subgraph Server["agent_server 云端控制平面"]
        API[API]
        AUTH[Auth / Security]
        TASK[Task Service]
        SCH[Scheduler]
        APPROVAL[Approval Service]
        DB[(PostgreSQL)]
    end

    subgraph Protocol["agent_protocol"]
        QUEUE[Task Queue]
        EVENT[Event Stream]
    end

    subgraph Worker["agent_worker 执行平面"]
        W1[Worker 1]
        W2[Worker 2]
        W3[Worker N]
    end

    subgraph Sandbox["agent_sandbox 隔离执行环境"]
        SDK[coding_agent.sdk]
        APP[coding_agent.app]
        HARNESS[harness]
        CORE[agent_core]
        AI[agent_ai]
        TOOLS[tools / plugins]
    end

    CLI & WEB & IDE --> API
    API --> AUTH --> TASK
    TASK --> DB
    TASK --> APPROVAL
    TASK --> SCH --> QUEUE

    QUEUE --> W1 & W2 & W3
    W1 & W2 & W3 --> SDK

    SDK --> APP
    APP --> HARNESS
    APP --> CORE
    CORE --> AI
    HARNESS --> TOOLS

    CORE --> EVENT
    EVENT --> API
```

其中，`agent_protocol` 定义消息格式，实际队列和事件传输由相应基础设施提供。

本地和云端两种模式最终共享同一套执行引擎。

```text
本地模式：

CLI
 └── coding_agent
      └── agent_core
           └── agent_ai


云端模式：

Web / CLI / IDE
 └── agent_server
      └── agent_worker
           └── agent_sandbox
                └── coding_agent
                     └── agent_core
                          └── agent_ai
```

---

### 十、针对你当前项目，建议如何分阶段实施？

我不建议现在一次性创建上面所有的目录。可以按照实际功能逐步演进。

| 阶段 | 新增或改造模块 | 阶段目标 |
|---|---|---|
| Phase 1 | `sdk.py`、`app.py`、`core/session.py` | 完善无终端运行及存储注入能力 |
| Phase 2 | `agent_protocol`、`agent_server` | 实现 HTTP 提交任务和实时事件查看 |
| Phase 3 | `agent_worker`、`agent_sandbox` | 实现独立进程及沙箱执行 |
| Phase 4 | `scheduler`、`storage` | 引入持久化任务队列与多节点调度 |
| Phase 5 | `auth`、`security` | 企业身份认证、细粒度权限与审计 |
| Phase 6 | `web`、`integrations` | 企业研发平台及 GitLab、Jira 集成 |

前几个阶段应限定在受控开发环境，基础身份校验、权限限制和执行隔离需要在开放企业用户使用前到位。

第一版真正需要新增的目录甚至可以只有这些：

```text
src/
├── agent_ai/                  # 保持现有
├── agent_core/                # 保持现有
├── coding_agent/              # 复用现有
│
├── agent_protocol/
│   ├── tasks.py
│   └── events.py
│
├── agent_server/
│   ├── main.py
│   ├── tasks.py
│   └── storage.py
│
├── agent_worker/
│   ├── main.py
│   └── runner.py
│
└── agent_sandbox/
    ├── base.py
    └── docker.py
```

同时需要调整 [pyproject.toml](../../../Li-Agent/pyproject.toml) 中的包发现范围，目前只包含 `agent_ai`、`agent_core` 和 `coding_agent`。云端服务的依赖可以通过可选依赖或独立发行包管理，避免增加本地用户的安装负担。

---

#### 十一、从架构设计角度总结

我认为你这个项目未来最有价值的扩展性，可以概括为四个维度。

| 扩展维度 | 当前项目基础 | 未来扩展 |
|---|---|---|
| 模型扩展性 | `agent_ai` | 企业模型网关、多模型调度 |
| 能力扩展性 | `harness`、`plugin_runtime`、`tools` | 企业工具生态、Skills、MCP |
| 运行环境扩展性 | `sdk`、`app`、`runtime` | 云端 Worker、沙箱、分布式执行 |
| 产品形态扩展性 | `cli`、`RPC`、`RunEvent` | Web、IDE、企业研发平台 |

**其中你当前最值得关注的是运行环境扩展性。**

你的项目已经具备模型抽象、Agent 核心循环、工具注册、SDK 和事件协议等基础能力。未来通过引入独立的 Server、Worker、Sandbox 和 Protocol 模块，就可以逐步完成从本地 Coding Agent 到企业级云端 Coding Agent 的架构演进，同时保持现有核心引擎的独立性和本地产品的兼容性。

---

## 07 Harness 如何支持扩展

**提问**

> coding-agent中的 harness如何承担扩展的任务来着

**回答**

你可以把当前项目中的 **Harness 理解为 Agent 的运行时装配层（Runtime Composition Layer）**。

它是你这个项目能够实现扩展性的关键设计之一。通过 Harness，可以在保持 Agent 核心循环稳定的情况下，改变 Agent 拥有哪些能力、使用哪些工具、受到哪些权限限制，以及在什么环境中运行。

结合你现在的代码，我们具体来看。

### 一、Harness 在整个项目中处于什么位置？

当前项目的核心架构可以抽象为：

```mermaid
flowchart TD
    A[CLI / SDK / RPC] --> B[app.py 应用层]
    B --> C[Harness 运行时装配层]
    C --> D[AgentCapabilities]
    D --> E[agent_core 核心执行引擎]
    E --> F[agent_ai 模型适配层]

    C --> G[Tools 工具系统]
    C --> H[Skills 技能系统]
    C --> I[Plugin 插件系统]
    C --> J[MCP 外部工具]
    C --> K[权限与安全策略]
    C --> L[Workspace 工作空间]
    C --> M[System Prompt]
```

各个模块的职责可以这样理解：

| 模块 | 解决的问题 |
|---|---|
| `agent_ai` | Agent 使用什么模型？ |
| `agent_core` | Agent 如何进行推理和工具调用循环？ |
| `harness` | Agent 在当前任务中具备哪些能力？ |
| `tools` | 每种能力具体如何实现？ |
| `app.py` | 如何组织一次完整的编程任务？ |
| `cli` | 用户如何操作 Agent？ |

Harness 的核心价值在于将 **Agent 的执行逻辑与运行时能力的装配逻辑解耦**。

---

### 二、你目前的 Harness 是如何实现的？

当前项目真实的目录结构为：

```text
src/coding_agent/harness/
├── __init__.py
├── builder.py
├── capabilities.py
├── delegation.py
├── preset.py
├── runtime.py
├── tool_registry.py
└── workspace.py
```

这几个文件共同完成了一次 Agent 运行环境的构建。

| 文件 | 当前职责 | 扩展价值 |
|---|---|---|
| [builder.py](../../../Li-Agent/src/coding_agent/harness/builder.py) | 构建 AgentRuntime | 统一运行时创建入口 |
| [runtime.py](../../../Li-Agent/src/coding_agent/harness/runtime.py) | 每轮装配工具、插件、权限 | 动态能力组合 |
| [capabilities.py](../../../Li-Agent/src/coding_agent/harness/capabilities.py) | 封装当前可用能力 | 统一能力交付 |
| [tool_registry.py](../../../Li-Agent/src/coding_agent/harness/tool_registry.py) | 注册内置工具及执行绑定 | 工具扩展 |
| [workspace.py](../../../Li-Agent/src/coding_agent/harness/workspace.py) | 绑定工作空间和 Shell 路径 | 运行环境扩展 |
| [preset.py](../../../Li-Agent/src/coding_agent/harness/preset.py) | 应用预设配置 | 不同任务场景配置 |
| [delegation.py](../../../Li-Agent/src/coding_agent/harness/delegation.py) | 子 Agent 委派相关逻辑 | 多 Agent 扩展 |

其中最核心的是三个类：

```text
AgentBuilder
      ↓
AgentRuntime
      ↓
AgentCapabilities
```

#### 1. AgentBuilder：构建 Agent 运行时

在你当前的 `builder.py` 中：

```python
class AgentBuilder:

    @staticmethod
    async def build(
        config: Config,
        extensions=None,
        *,
        catalog=None,
    ) -> AgentRuntime:

        config = await run_disk(
            bind_workspace,
            config,
            config.workspace,
        )

        config = await run_disk(
            apply_preset,
            config,
        )

        current = await run_disk(
            discover_skills,
            config,
        )

        if catalog != current:
            catalog = current

        return AgentRuntime(
            config,
            catalog,
            extensions,
        )
```

它目前主要完成：

1. 绑定工作空间。
2. 应用运行预设。
3. 发现可用 Skills。
4. 创建 AgentRuntime。

这个设计的扩展价值在于，未来不同来源的任务可以通过统一的构建入口创建运行时。

```text
本地 CLI 配置 ──────┐
                   │
SDK 配置 ──────────┤
                   ├── AgentBuilder ── AgentRuntime
云端任务配置 ───────┤
                   │
企业策略配置 ───────┘
```

企业策略和任务配置需要由可信的调用方提前合并、校验。

---

#### 2. AgentRuntime：动态装配运行能力

这是整个 Harness 中最关键的部分。

你当前 [runtime.py](../../../Li-Agent/src/coding_agent/harness/runtime.py) 中的 `turn()` 会在每轮运行时完成工具和扩展的装配。

将现有代码简化后，可以理解为：

```python
class AgentRuntime:

    @asynccontextmanager
    async def turn(self, messages, ...):

        # 检查工作空间
        check_workspace_binding()

        # 创建内置工具
        tools = build_default_registry(...)

        # 加载扩展
        extensions = load_workspace_extensions(...)

        # 创建权限作用域
        scope = ToolScope(...)

        # 按条件发现 MCP 工具
        dynamic_tools = discover_mcp(...)

        # 根据权限筛选工具
        registry = filter_tools(...)

        # 交付当前运行能力
        yield AgentCapabilities(...)

        # 清理运行资源
        cleanup()
```

上面是逻辑示意，省略了实际代码中的条件判断。

这里有一个非常重要的特点：

**Agent 每轮实际可用的工具集合，可以根据运行环境和权限动态变化。**

例如：

```text
                 AgentRuntime.turn()
                         │
        ┌────────────────┼────────────────┐
        ▼                ▼                ▼
    只读模式          编程模式          受限子 Agent
        │                │                │
     read             read             read
     grep             grep             grep
     search           edit             部分内置工具
                      write
                      bash
```

具体工具范围还取决于当前配置和插件授权。

这样就可以让同一个 Agent Core 在不同场景下拥有不同能力。

---

#### 3. AgentCapabilities：将装配好的能力交付给应用层

你当前的 [capabilities.py](../../../Li-Agent/src/coding_agent/harness/capabilities.py) 已经定义了：

```python
@dataclass(frozen=True)
class AgentCapabilities:
    config: Config
    registry: ToolRegistry
    catalog: SkillCatalog
    extensions: WorkspaceExtensions | ExtensionRuntime
    diagnostics: tuple
    scoped: bool
    scope: ToolScope
    tool_info: dict
    delegated: bool
```

它还负责根据当前实际启用的工具、Skills 和扩展生成 Prompt。

可以将它理解为一次运行所使用的能力集合。

```text
AgentCapabilities
│
├── Config                当前配置
├── ToolRegistry          可用工具
├── SkillCatalog          可用技能
├── Extensions            已加载扩展
├── ToolScope             权限作用域
├── Prompt                系统提示词
└── Diagnostics           诊断信息
```

在 `app.py` 中，就可以从这个对象获取本轮执行所需的能力。

```python
config = capabilities.config

tools = capabilities.registry

extensions = capabilities.extensions

prompt = capabilities.prompt
```

最终交给 Agent Loop 执行。

这使得 Agent Core 不需要关心某个工具来自内置模块、第三方插件还是 MCP。

---

### 三、Harness 具体如何承担扩展任务？

我认为可以从五个维度理解。

#### 1. 工具扩展

假设未来企业希望 Agent 可以访问 Jira 工单。

新增一个 Jira 插件，提供以下工具：

```text
Jira Plugin
├── get_issue
├── search_issues
├── update_issue
└── add_comment
```

经过 Harness 现有的扩展加载和工具注册机制：

```text
Jira Plugin
      ↓
Plugin Runtime
      ↓
AgentRuntime.turn()
      ↓
权限筛选与执行绑定
      ↓
ToolRegistry
      ↓
Agent Core
```

Agent 就能够发现并使用这些工具。

对于符合现有插件接口的新增工具，通常无需修改 `agent_core/loop.py`。

这就是工具层面的扩展性。

---

#### 2. Agent 能力扩展

假设同一个项目需要提供三种 Agent：

- Coding Agent
- Code Review Agent
- Testing Agent

完全可以通过预设、系统提示、Skills 和工具集合的组合实现。

| 能力 | Coding Agent | Review Agent | Testing Agent |
|---|---|---|---|
| Read | ✅ | ✅ | ✅ |
| Search | ✅ | ✅ | ✅ |
| Edit | ✅ | ❌ | 限测试文件 |
| Bash | 受控 | ❌ | 限定测试环境 |
| Git Push | 审批 | ❌ | ❌ |
| Review Skill | 可选 | ✅ | 可选 |
| Testing Skill | 可选 | 可选 | ✅ |

未来可以沿着 `preset.py` 的方向扩展预设管理。

```text
harness/
├── preset.py
└── presets/
    ├── coding.yaml
    ├── review.yaml
    ├── testing.yaml
    └── enterprise.yaml
```

例如未来设计的 Review Agent 配置：

```yaml
name: code-review

permissions: read-only

tools:
  - read
  - search

skills:
  - code-review
  - coding-standard

delegation: false
```

这是建议的配置形式，现有项目尚未实现上述完整配置格式及所有细粒度限制。

最终可以实现：

```mermaid
flowchart TD
    A[同一个 Agent Core] --> B[Harness]
    B --> C[Coding Preset]
    B --> D[Review Preset]
    B --> E[Testing Preset]
    C --> F[Coding Agent]
    D --> G[Review Agent]
    E --> H[Testing Agent]
```

这也是 Harness 支撑不同类型 Agent 的一种方式。

---

#### 3. 运行环境扩展——云端化最重要的部分

这部分就是我们之前讨论的重点。

目前你的 Harness 在装配工具时，依赖本地工作空间和 Shell 环境。

例如实际的 `tool_registry.py` 中：

```python
entries = {
    "builtin.filesystem": lambda ctx:
        filesystem.register(
            ctx,
            workspace_root,
            skill_catalog,
        ),

    "builtin.shell": lambda ctx:
        shell.register(
            ctx,
            workspace_root,
            bash_options,
            bash_path,
            bash_fallback_encoding,
        ),
}
```

这说明工具注册和当前执行环境存在绑定关系。

目前是：

```text
Harness
   │
   ├── Filesystem Tool ── 本地文件系统
   ├── Shell Tool ─────── 本地 Bash
   └── Search Tool ────── 本地工作空间
```

未来可以引入执行环境接口。

```text
coding_agent/harness/
├── builder.py
├── runtime.py
├── capabilities.py
├── tool_registry.py
├── workspace.py
│
└── environment/
    ├── base.py
    ├── local.py
    └── remote.py
```

通过运行环境抽象实现：

```mermaid
flowchart TD
    A[Agent Core] --> B[Tool Registry]
    B --> C[Filesystem Tool]
    B --> D[Shell Tool]
    B --> E[Search Tool]

    C & D & E --> F[ExecutionEnvironment]

    F --> G[Local Environment]
    F --> H[Remote Environment]

    G --> I[本地操作系统]
    H --> J[云端沙箱]
```

例如未来的接口：

```python
class ExecutionEnvironment(Protocol):

    async def read_file(
        self,
        path: str,
    ) -> str:
        ...

    async def execute(
        self,
        command: str,
    ) -> CommandResult:
        ...
```

Harness 可以根据宿主提供的环境进行装配。

```python
runtime = await AgentBuilder.build(
    config,
    environment=LocalEnvironment(),
)
```

或者：

```python
runtime = await AgentBuilder.build(
    config,
    environment=RemoteEnvironment(sandbox_id),
)
```

上述 `environment` 参数属于未来扩展设计。

对于第一版云端部署，也可以直接将完整 Agent 放到沙箱中运行。此时 Harness 继续使用沙箱内部的本地文件系统，现有工具基本可以复用。

**Harness 负责适配和装配执行环境，云端 Worker 负责创建、分配和销毁执行环境。**

---

#### 4. 安全策略扩展

这是你的 Harness 目前已经具备一定基础的能力。

查看 `runtime.py` 可以发现，当前已经存在：

```python
scope = ToolScope(
    config,
    extensions,
    activate=activate,
)
```

还会经过：

```python
if not permits(config, name):
    continue
```

以及：

```python
bound.execute = scope.bind(
    bound.execute,
    name,
)
```

这意味着 Harness 在工具装配过程中，已经参与了权限筛选和执行约束。

未来企业云端化，可以进一步加入企业策略。

```text
企业安全策略
      │
用户角色权限
      │
项目访问权限
      │
任务执行权限
      │
      ▼
Harness 能力装配
      │
      ▼
最终允许使用的工具集合
```

例如某个员工只能访问订单系统：

```yaml
project: order-service

permissions:
  read: allow
  edit: allow
  shell: restricted
  git_push: approval
  deploy: deny
```

Harness 根据经过验证的权限配置进行工具装配。

如果禁止某项能力，就可以不向模型注册对应工具，并在工具实际执行时再次检查授权。

当然，Harness 属于应用层权限控制，企业云端仍然需要操作系统、网络和沙箱提供强制隔离。

---

#### 5. 多 Agent 扩展

你当前已有 `delegation.py`，并且 `runtime.py` 中已经存在：

```python
delegation=False
delegated=False
```

以及对子 Agent 工具和扩展加载的限制。

这为后续多 Agent 系统提供了基础。

未来可以通过 Harness 为不同 Agent 构建独立的能力集合。

```text
                 主 Agent
                    │
                 Harness
                    │
       ┌────────────┼────────────┐
       ▼            ▼            ▼
   Frontend      Backend      Testing
    Agent         Agent        Agent
       │            │            │
   前端工具集     后端工具集     测试工具集
   前端 Skills    后端 Skills    测试 Skills
   独立权限       独立权限       独立权限
```

未来云端调度器甚至可以将这些 Agent 分配到不同的 Worker 上。

Harness 负责每个 Agent 的能力构建，调度器负责 Agent 之间的任务分发与协作。

---

### 四、云端化之后，Harness 的位置会发生什么变化？

这是你需要重点理解的地方。

##### 当前本地架构

```text
CLI
 └── app.py
      └── Harness
           ├── 本地工作空间
           ├── 本地工具
           ├── Skills
           ├── Plugins
           └── 权限策略
                ↓
            Agent Core
```

##### 未来云端架构

```text
Web / CLI / IDE
       │
       ▼
Agent Server
       │
       ▼
Agent Worker
       │
       ▼
独立执行沙箱
       │
       └── app.py
            └── Harness
                 ├── 沙箱工作空间
                 ├── 企业授权工具
                 ├── 企业 Skills
                 ├── 企业 Plugins
                 ├── 企业 MCP
                 └── 企业权限策略
                      ↓
                  Agent Core
```

两者的主要变化集中在运行宿主、运行配置和可用能力来源。

Agent Core 的推理与工具调用循环依然可以保持一致。

---

### 五、Harness 的职责边界

需要特别注意，Harness 虽然承担扩展职责，也不能把所有功能都放进去。

| 功能 | 是否属于 Harness 职责 |
|---|---|
| 工作空间绑定 | ✅ |
| 工具注册与装配 | ✅ |
| Skills 发现与组合 | ✅ |
| 插件加载与生命周期协调 | ✅ |
| MCP 工具接入 | ✅ |
| 权限筛选及执行绑定 | ✅ |
| Agent 能力预设 | ✅ |
| 运行环境适配 | ✅ |
| 企业用户登录 | ❌ |
| 分布式任务调度 | ❌ |
| 数据库管理 | ❌ |
| Kubernetes 集群管理 | ❌ |
| 沙箱创建与销毁 | ❌ 由外部执行基础设施负责 |
| 模型推理循环 | ❌ 由 Agent Core 负责 |

否则 Harness 很容易成为一个职责过于庞大的模块。

---

### 六、如果你需要在面试或项目汇报中回答

假如面试官问：

**你的 Coding Agent 是如何通过 Harness 实现扩展性的？未来如何支持云端部署？**

你可以这样回答：

> 我在项目中设计了独立的 Harness 运行时装配层，将 Agent 核心执行逻辑与运行环境、工具系统、技能系统及权限策略进行解耦。
>
> Harness 主要通过 AgentBuilder、AgentRuntime 和 AgentCapabilities 三个核心组件，分别完成运行时构建、每轮能力动态装配以及能力集合的统一交付。Agent Core 通过统一的工具注册表执行任务，无需了解具体工具的来源和装配过程。
>
> 在扩展性方面，可以通过插件注册、Skills、MCP 和运行预设扩展 Agent 的能力，也可以通过执行环境抽象支持本地与云端运行。
>
> 未来进行企业云端化时，可以在外围增加 Server、Worker 和 Sandbox 模块，由 Worker 管理任务执行和沙箱生命周期，Harness 根据企业权限策略及运行环境装配 Agent 能力，从而实现同一套 Agent 核心在不同部署场景下的复用。

最后，用一句话概括你这个项目中 Harness 的设计思想：

**Agent Core 决定 Agent 如何运行，Harness 决定 Agent 在当前环境下具备什么能力，而云端平台决定 Agent 在哪里运行、为谁运行以及何时运行。**

---

## 08 插件与生态扩展

**提问**

> 后续添加插件或者进行生态扩展，此时

**回答**

如果后续需要添加插件或者进行生态扩展，那么 **Harness 的核心作用就是提供统一的能力接入和运行时装配机制，让第三方开发者能够扩展 Agent 的能力，而无需修改 Agent 核心代码。**

实际上，你现在的项目已经具备了插件生态的基础架构。

### 一、当前项目如何支撑插件扩展？

你目前的项目中，有三个与生态扩展密切相关的模块。

```text
src/coding_agent/
├── harness/                  # 能力装配与运行时管理
├── plugin_runtime/           # 插件运行时与扩展协议
├── builtin/                  # 内置插件
└── tools/                    # 具体工具实现
```

它们之间的职责划分如下：

| 模块 | 职责 |
|---|---|
| `harness` | 决定当前 Agent 装配哪些能力 |
| `plugin_runtime` | 规定插件如何注册、加载、授权和运行 |
| `builtin` | 通过插件机制提供官方内置能力 |
| `tools` | 提供具体工具的执行逻辑 |
| `agent_core` | 统一调用装配完成的工具 |

其中，**Plugin Runtime 提供扩展机制，Harness 负责组合扩展能力。**

```mermaid
flowchart TD
    A[内置插件] --> D[Plugin Runtime]
    B[第三方插件] --> D
    C[企业自定义插件] --> D

    D --> E[Harness]
    F[Skills] --> E
    G[MCP] --> E
    H[权限与预设] --> E

    E --> I[AgentCapabilities]
    I --> J[Agent Core]
```

### 二、你的 Plugin Runtime 已经提供了哪些扩展能力？

当前目录结构：

```text
plugin_runtime/
├── api.py
├── context.py
├── types.py
├── registry.py
├── discovery.py
├── loader.py
├── permissions.py
├── events.py
├── hooks.py
├── storage.py
├── network.py
├── isolated.py
├── isolated_worker.py
├── diagnostics.py
└── ui.py
```

这套结构已经覆盖了插件生命周期中的多个关键环节。

| 文件 | 扩展职责 |
|---|---|
| `api.py` | 统一插件注册入口 |
| `context.py` | 向插件提供受控的宿主接口 |
| `types.py` | 插件描述和类型定义 |
| `registry.py` | 扩展能力注册 |
| `discovery.py` | 插件发现 |
| `loader.py` | 插件加载与更新 |
| `permissions.py` | 插件授权及权限检查 |
| `events.py` | 事件订阅 |
| `hooks.py` | 行为扩展 |
| `storage.py` | 插件存储 |
| `isolated.py` | 隔离插件运行 |
| `diagnostics.py` | 插件诊断 |

你的插件系统已经超出了单纯的 Tool Registry，开始具备通用插件框架的特征。

### 三、假设现在需要添加一个 GitLab 插件

我们通过具体案例来理解。

假设某家企业使用 Li-Agent，希望增加以下能力：

- 查询 GitLab Issue。
- 获取 Merge Request。
- 查看流水线状态。
- 提交代码审查意见。
- 创建 Merge Request。

理想情况下，企业开发者只需要开发一个独立插件。

```text
gitlab-plugin/
├── gitlab.json                # 插件描述
├── gitlab.py                  # 插件入口
├── client.py                  # GitLab API 封装
├── tools/
│   ├── get_issue.py
│   ├── get_merge_request.py
│   ├── get_pipeline.py
│   └── create_merge_request.py
└── tests/
```

以上为建议的独立插件开发目录，发布时需要适配当前宿主支持的插件文件布局。

##### 第一步：注册插件能力

你当前已经提供了统一的 `register(ctx)` 注册机制。

例如：

```python
def register(ctx):
    ctx.tools.register(get_issue_tool)
    ctx.tools.register(get_pipeline_tool)
    ctx.tools.register(create_mr_tool)
```

这是简化的注册示例，实际工具需要遵循项目的 Tool 定义和插件声明规范。

##### 第二步：插件发现和加载

由现有的：

```text
plugin_runtime/
├── discovery.py
├── loader.py
└── permissions.py
```

完成：

```text
发现插件描述
      ↓
检查插件是否启用
      ↓
检查插件来源和授权
      ↓
加载插件入口
      ↓
执行 register(ctx)
      ↓
注册扩展能力
```

##### 第三步：Harness 装配插件

你当前的 `harness/runtime.py` 已经具有类似的处理逻辑：

```python
extensions, diagnostics = load_workspace_extensions(
    tools,
    config,
    ...
)
```

随后通过权限校验和工具绑定，将允许使用的工具加入本轮注册表。

最终形成：

```text
ToolRegistry
├── read
├── edit
├── write
├── bash
├── grep
├── gitlab_get_issue             # 新增
├── gitlab_get_pipeline          # 新增
└── gitlab_create_mr             # 新增
```

##### 第四步：Agent 自动获得新能力

此时用户就可以输入：

> 帮我查看 GitLab 中编号为 1024 的 Bug，分析代码并修复，完成后创建 MR。

Agent 可以根据实际注册的工具自主进行决策。

```text
gitlab_get_issue
        ↓
       read
        ↓
       edit
        ↓
       bash
        ↓
gitlab_create_mr
```

整个过程中，符合现有扩展接口的插件通常无需修改：

- `agent_core/loop.py`
- `agent_core/state.py`
- `agent_ai`
- `harness/runtime.py`

这体现了软件设计中的**开闭原则（Open-Closed Principle）**，通过新增扩展实现新功能，保持核心执行逻辑稳定。

---

### 四、Harness 支撑的生态扩展有哪些？

未来 Li-Agent 的生态可以分为五个方向。

#### 1. Tool 生态

扩展 Agent 能够执行的具体操作。

```text
Tools Ecosystem
├── GitLab
├── GitHub
├── Jira
├── Docker
├── Kubernetes
├── Database
├── Browser
└── 企业内部工具
```

例如给 Agent 增加数据库查询、CI 流水线查询等能力。

#### 2. Skills 生态

扩展 Agent 完成任务的方法和领域知识。

```text
Skills Ecosystem
├── code-review
├── frontend-design
├── backend-development
├── unit-testing
├── database-design
├── security-review
└── enterprise-coding-standard
```

例如企业可以将内部研发规范封装成 Skill：

```text
enterprise-code-review/
├── SKILL.md
├── references/
│   ├── coding-standard.md
│   └── review-checklist.md
└── templates/
    └── review-report.md
```

Harness 在构建运行时时发现这些 Skills，并将可用技能信息纳入上下文。

#### 3. MCP 生态

通过标准化协议连接外部工具服务。

```text
Li-Agent
    │
    ├── GitHub MCP Server
    ├── GitLab MCP Server
    ├── Figma MCP Server
    ├── Database MCP Server
    └── Enterprise MCP Server
```

当前项目已经支持本地 MCP 服务接入。

未来对于拥有成熟外部服务的企业，可以优先考虑 MCP，降低为每个外部系统编写专用 Python 插件的成本。

#### 4. Hook 与 Event 生态

这个方向在企业场景中尤其有价值。

你当前的 `PluginContext` 已经提供了多种扩展接口，包括：

```python
ctx.tools
ctx.commands
ctx.prompts
ctx.events
ctx.hooks
ctx.lifecycle
ctx.context
ctx.storage
ctx.ui
```

这些接口使插件有机会参与 Agent 的运行过程。

例如未来可以开发：

| 插件 | 作用 |
|---|---|
| Audit Plugin | 记录运行和工具调用事件 |
| Cost Plugin | 统计模型调用成本 |
| Notification Plugin | 任务完成后发送通知 |
| Prompt Plugin | 注入企业研发规范 |
| Monitoring Plugin | 上报运行指标 |
| Compliance Plugin | 辅助检查合规要求 |

需要注意，事件订阅主要用于观察运行过程。涉及强制阻止操作的企业安全策略，仍应由可信宿主的权限检查和执行边界保证。

#### 5. Agent 生态

当插件、Skills、工具、Prompt 和权限策略能够自由组合时，就可以进一步形成不同类型的 Agent。

```mermaid
flowchart TD
    A[统一 Agent Core] --> B[Harness]

    B --> C[代码开发 Agent]
    B --> D[代码审查 Agent]
    B --> E[测试 Agent]
    B --> F[运维 Agent]

    C --> C1[文件工具 + Shell + Coding Skills]
    D --> D1[只读工具 + Review Skills]
    E --> E1[测试工具 + Testing Skills]
    F --> F1[运维工具 + 受控权限]
```

不同类型的 Agent 可以共享同一个核心执行引擎，通过能力组合实现差异化。

---

### 五、Plugin、MCP、Skills 和 Harness 有什么区别？

这是你进行项目架构介绍时很值得讲清楚的地方。

| 模块 | 核心作用 | 举例 |
|---|---|---|
| **Tool** | 定义一个具体操作 | 读取文件、查询 Issue |
| **Skill** | 描述如何完成某类任务 | 代码审查流程 |
| **Plugin** | 扩展宿主的运行能力和行为 | GitLab 插件、审计插件 |
| **MCP** | 标准化连接外部工具服务 | 数据库 MCP Server |
| **Preset** | 定义不同场景的能力组合 | Review、Coding |
| **Harness** | 发现、协调和装配运行能力 | 构建当前 Agent |
| **Agent Core** | 推理、决策和执行循环 | 模型调用与工具执行 |

举一个完整的企业代码审查场景：

```text
Review Preset
      │
      ├── Skill      企业代码审查规范
      ├── Tool       读取文件、搜索代码
      ├── MCP        获取 GitLab MR
      ├── Plugin     审计运行事件
      ├── Prompt     代码审查要求
      └── Policy     禁止修改代码
              │
              ▼
           Harness
              │
              ▼
       Code Review Agent
```

**Harness 将这些相互独立的扩展机制组合成一个可运行的 Agent。**

---

### 六、未来如何进一步发展成插件生态平台？

如果希望 Li-Agent 未来具备类似 VS Code 的第三方插件生态，我建议在现有架构基础上逐步增加以下模块。

```text
Li-Agent/
├── src/
│   ├── agent_ai/
│   ├── agent_core/
│   ├── coding_agent/
│   │   ├── harness/
│   │   ├── plugin_runtime/
│   │   ├── builtin/
│   │   └── tools/
│   │
│   └── plugin_sdk/                 # 新增：独立插件开发 SDK
│       ├── api.py
│       ├── types.py
│       ├── context.py
│       ├── decorators.py
│       └── testing.py
│
├── examples/
│   └── plugins/                    # 官方插件示例
│       ├── hello-world/
│       ├── gitlab/
│       └── code-review/
│
├── templates/
│   └── plugin/                     # 插件开发模板
│
├── docs/
│   └── developers/                 # 开发者文档
│       ├── plugin-sdk.md
│       ├── plugin-lifecycle.md
│       ├── plugin-permissions.md
│       └── publishing.md
│
└── tests/
    └── plugin_contracts/           # 插件兼容性测试
```

这里面最值得优先考虑的是以下四个方向。

##### 1. 独立 Plugin SDK

第三方开发者只需要安装未来提供的 SDK。

```bash
pip install li-agent-plugin-sdk
```

通过稳定的公共接口开发插件，避免依赖 Li-Agent 内部实现。

##### 2. 插件版本与兼容性管理

未来插件描述文件可以支持：

```json
{
  "id": "enterprise.gitlab",
  "version": "1.0.0",
  "api_version": "1",
  "capabilities": [
    "tools",
    "events"
  ],
  "permissions": [
    "network:gitlab.internal"
  ]
}
```

这是未来协议示例，需要额外实现版本兼容检查和网络权限执行机制。

##### 3. 插件市场

你当前已经具备本地 wheel 包安装、版本切换、静态资源加载及扩展授权等能力。

可以逐步演进为：

```text
本地插件
    ↓
本地 wheel 分发
    ↓
企业私有插件仓库
    ↓
官方插件市场
    ↓
第三方开发者生态
```

未来可以设计类似的命令：

```bash
li-agent plugins search gitlab
li-agent plugins install enterprise.gitlab
li-agent plugins update enterprise.gitlab
li-agent plugins remove enterprise.gitlab
```

这些市场命令目前尚未实现。

##### 4. 插件安全隔离

这是发展第三方生态时必须重点解决的问题。

当前项目已经具有隔离插件运行的基础，但现有隔离模式主要支持受限的无状态工具，并不支持通用网络访问、项目文件和完整宿主回调。

未来可以分级管理：

| 插件类型 | 建议运行方式 |
|---|---|
| 官方内置插件 | 可信进程内运行 |
| 企业审核插件 | 按企业授权策略运行 |
| 普通第三方插件 | 独立受限进程或沙箱 |
| 外部系统集成 | 受控 MCP 服务 |
| 未经授权插件 | 禁止加载 |

同时引入插件签名、版本锁定、权限声明、来源验证和撤销机制。

---

### 七、从软件架构角度，Harness 体现了哪些设计思想？

你的项目实际上已经体现了以下设计思想。

| 设计思想 | 项目中的体现 |
|---|---|
| 开闭原则 OCP | 新增插件扩展工具能力 |
| 控制反转 IoC | 宿主统一控制插件加载和运行生命周期 |
| 依赖注入 DI | 通过 PluginContext 提供宿主能力 |
| 注册表模式 Registry | ToolRegistry 统一管理工具 |
| 构建者思想 Builder | AgentBuilder 统一创建运行时 |
| 观察者模式 Observer | RunEvent 与事件订阅 |
| 策略模式 Strategy | 不同预设、权限和工具组合 |
| 微内核架构 Microkernel | 稳定核心与可扩展外围插件 |

其中，**微内核架构（Microkernel Architecture）** 是非常适合用来描述你未来生态扩展方向的一种架构思想。

```mermaid
flowchart TB
    A[GitLab Plugin] --> H[Harness / Plugin Runtime]
    B[Jira Plugin] --> H
    C[Database Plugin] --> H
    D[Skills] --> H
    E[MCP] --> H
    F[企业插件] --> H
    G[第三方插件] --> H

    H --> CORE[Agent Core 稳定核心]
    CORE --> AI[Model Provider]
```

核心维持稳定，外围能力通过标准化接口持续扩展。

---

### 八、如果作为项目未来展望或者面试回答

你可以这样描述：

> 在项目架构设计上，我引入了 Harness 运行时装配层与 Plugin Runtime 插件运行时，将 Agent 核心执行逻辑与具体业务能力解耦。
>
> Harness 负责根据当前运行配置、工作空间和权限策略，动态装配 Tools、Skills、Plugins、MCP 以及系统提示词，并通过统一的 AgentCapabilities 对象向应用层提供运行能力。
>
> Plugin Runtime 则负责插件发现、注册、授权、生命周期管理及事件扩展，使开发者能够通过标准化接口扩展 Agent 功能，减少对核心代码的修改。
>
> 后续计划进一步提供独立的 Plugin SDK、插件开发模板、版本兼容机制、企业私有插件仓库及安全隔离机制，逐步形成开放的 Agent 扩展生态。同时结合云端部署能力，支持企业根据自身研发场景定制和分发不同类型的 Agent。

**总结而言，你这个项目可以沿着三个方向持续扩展：**

- **纵向扩展** —— 通过模型、上下文管理和 Agent Loop 优化提升智能能力。
- **横向扩展** —— 通过 Harness、Plugin、Skills 和 MCP 扩大业务能力覆盖范围。
- **部署扩展** —— 通过 Server、Worker 和 Sandbox 实现云端化及企业级应用。

这三个方向可以共同支撑 Li-Agent 从一个终端 Coding Agent 演进为可定制、可扩展、可独立部署的 Agent 平台。

---

## 09 外置插件的处理流程

**提问**

> 外置插件如何进行处理

**回答**

外置插件是你这个项目后续进行生态扩展的重点。你目前已经实现了一套外置插件的发现、授权、加载、注册和运行机制。

其核心设计是 **内置插件与外置插件统一装配，外置插件独立开发、独立分发、显式授权**。

#### 一、内置插件和外置插件的区别

| 对比项 | 内置插件 Built-in Plugin | 外置插件 External Plugin |
|---|---|---|
| 存放位置 | `src/coding_agent/builtin/` | `.coding-agent/plugins/` |
| 开发者 | 项目维护者 | 用户、企业、第三方开发者 |
| 分发方式 | 随主程序发布 | 独立分发 |
| 加载方式 | 内置注册 | 动态发现与加载 |
| 信任方式 | 宿主内置 | 显式授权 |
| 更新方式 | 随主程序升级 | 独立更新 |
| 扩展示例 | Read、Edit、Bash | GitLab、Jira、企业审计 |

两者最终都可以通过 Harness 装配到 Agent 的运行能力中。

```mermaid
flowchart TD
    A[内置插件 builtin] --> D[工具注册与能力装配]
    B[用户级外置插件] --> E[Plugin Runtime]
    C[项目级外置插件] --> E
    E --> F[授权与校验]
    F --> D
    D --> G[Harness]
    G --> H[AgentCapabilities]
    H --> I[Agent Core]
```

#### 二、外置插件应该放在哪里？

根据你当前的 [discovery.py](../../../Li-Agent/src/coding_agent/plugin_runtime/discovery.py)，项目已经支持两种来源的外置插件。

##### 1. 用户级插件

适用于用户自己的多个项目。

```text
~/.coding-agent/
├── settings.json
└── plugins/
    ├── gitlab/
    │   ├── plugin.json
    │   └── plugin.py
    │
    └── jira/
        ├── plugin.json
        └── plugin.py
```

##### 2. 项目级插件

适用于某个特定项目。

```text
enterprise-project/
├── src/
├── tests/
└── .coding-agent/
    ├── skills/
    ├── prompts/
    └── plugins/
        ├── audit/
        │   ├── plugin.json
        │   └── plugin.py
        │
        └── review/
            ├── plugin.json
            └── plugin.py
```

当前代码也支持更加简单的双文件形式。

```text
.coding-agent/
└── plugins/
    ├── demo.json
    └── demo.py
```

这意味着第三方开发者可以在 Li-Agent 源码仓库之外开发插件。

---

#### 三、实际如何开发一个外置插件？

以一个文本处理工具插件为例。

##### 第一步：声明插件信息

`.coding-agent/plugins/demo/plugin.json`

```json
{
  "id": "demo",
  "version": "1.0.0",
  "api_version": 1,
  "capabilities": ["tools"]
}
```

插件声明主要用于描述：

- 插件唯一 ID
- 插件版本
- 插件 API 版本
- 插件所需能力

##### 第二步：实现插件入口

`.coding-agent/plugins/demo/plugin.py`

```python
from agent_core.tools import Tool, ToolResult


def uppercase(text: str):
    return ToolResult(
        ok=True,
        content=text.upper(),
    )


def register(ctx):
    ctx.tools.register(
        Tool(
            name="uppercase",
            description="将输入文本转换为大写",
            parameters={
                "type": "object",
                "properties": {
                    "text": {
                        "type": "string"
                    }
                },
                "required": ["text"]
            },
            execute=uppercase,
        )
    )
```

这个例子采用你当前项目的 `register(ctx)` 注册机制，作为接口示意，未实际安装运行验证。

插件开发者主要关注自己的业务逻辑和工具声明。

##### 第三步：宿主授权

你当前的 [permissions.py](../../../Li-Agent/src/coding_agent/plugin_runtime/permissions.py) 对进程内外置插件设置了多重授权检查。

例如宿主配置可以通过 Python 设置：

```python
config = replace(
    config,
    trust_project_extensions=True,
    plugin_grants={
        "project:demo": ("tools",)
    },
)
```

只有满足信任和能力授权要求，插件才能通过相应检查。

插件自己在 JSON 中声明需要什么权限，并不意味着它已经获得这些权限。

---

### 四、外置插件的完整加载流程

这部分是你项目架构中非常值得介绍的地方。

```mermaid
flowchart TD
    A[启动 Agent 或重新加载] --> B[discovery.py 扫描插件目录]
    B --> C[读取插件静态清单]
    C --> D[校验 ID 与 API 版本]
    D --> E{插件是否启用}
    E -->|否| X[跳过插件]
    E -->|是| F{宿主是否授权}
    F -->|否| X
    F -->|是| G[loader.py 加载入口]
    G --> H[构建 PluginContext]
    H --> I[调用 register ctx]
    I --> J[注册工具及其他扩展能力]
    J --> K[Harness 每轮能力装配]
    K --> L[执行权限筛选]
    L --> M[AgentCapabilities]
    M --> N[Agent Core]
```

对应你目前的源码：

| 阶段 | 负责模块 |
|---|---|
| 插件发现 | [discovery.py](../../../Li-Agent/src/coding_agent/plugin_runtime/discovery.py) |
| 清单校验 | [types.py](../../../Li-Agent/src/coding_agent/plugin_runtime/types.py) |
| 权限检查 | [permissions.py](../../../Li-Agent/src/coding_agent/plugin_runtime/permissions.py) |
| 动态加载 | [loader.py](../../../Li-Agent/src/coding_agent/plugin_runtime/loader.py) |
| 注册接口 | [api.py](../../../Li-Agent/src/coding_agent/plugin_runtime/api.py) |
| 能力注入 | [context.py](../../../Li-Agent/src/coding_agent/plugin_runtime/context.py) |
| 注册管理 | [registry.py](../../../Li-Agent/src/coding_agent/plugin_runtime/registry.py) |
| 运行时装配 | [runtime.py](../../../Li-Agent/src/coding_agent/harness/runtime.py) |
| 能力交付 | [capabilities.py](../../../Li-Agent/src/coding_agent/harness/capabilities.py) |

这里有一个很好的设计细节：

**先读取静态插件清单并进行授权检查，然后再加载可执行 Python 代码。**

这样可以避免仅仅因为扫描插件目录，就直接执行其中的代码。

---

### 五、外置插件可以扩展哪些能力？

你目前的 `PluginContext` 已经为插件提供了多种扩展接口。

```text
PluginContext
├── tools                 工具注册
├── commands              自定义命令
├── prompts               提示词扩展
├── events                事件订阅
├── hooks                 行为扩展
├── lifecycle             生命周期
├── context               上下文变换
├── config                插件配置
├── resources             插件资源
├── storage               插件存储
└── ui                    用户界面
```

具体接口是否可用取决于插件声明、宿主授权及运行模式。

假设未来发展企业生态，可以开发以下插件：

| 外置插件 | 使用的扩展机制 | 功能 |
|---|---|---|
| GitLab Plugin | Tools | 查询 MR、获取 Issue |
| Jira Plugin | Tools | 查询研发工单 |
| Audit Plugin | Events | 记录运行事件 |
| Notification Plugin | Events | 任务完成通知 |
| Enterprise Prompt | Prompts | 企业研发规范 |
| Cost Plugin | Events | 统计模型用量 |
| Review Plugin | Commands | 自定义审查命令 |
| Knowledge Plugin | Context | 补充企业知识 |

这样就能将大量企业定制需求放在外部插件中实现，减少主程序维护企业专属业务逻辑的负担。

---

### 六、外置插件最重要的问题：安全性

尤其是你后续计划进行企业云端化，需要重点考虑这个问题。

假设一个第三方插件只声明了：

```json
{
  "capabilities": ["tools"]
}
```

如果它以普通 Python 模块的形式在宿主进程内运行，那么它仍然可能直接使用 Python 标准库访问文件、环境变量、网络等资源。

**插件接口的权限控制无法替代操作系统级别的安全隔离。**

你现在项目已经有两种相关的运行机制。

```text
plugin_runtime/
├── loader.py                # 进程内插件
├── isolated.py              # 隔离运行管理
└── isolated_worker.py       # 隔离执行进程
```

##### 1. 进程内插件

```text
Li-Agent 主进程
├── Agent Core
├── Harness
├── Plugin Runtime
└── External Plugin
```

优点：

- 调用开销小。
- 能够使用丰富的宿主扩展接口。
- 开发简单。

适合经过审核、完全可信的插件。

##### 2. 隔离插件

```text
Li-Agent 主进程
├── Agent Core
├── Harness
└── Plugin Runtime
         │
         │ 受控通信
         ▼
┌───────────────────────┐
│   独立插件执行进程       │
│                       │
│   External Plugin     │
│   受限文件访问          │
│   受限系统能力          │
└───────────────────────┘
```

你现有的 Linux 隔离插件机制使用 Bubblewrap，支持入口文件摘要校验以及独立进程执行。

不过目前主要支持无状态工具，不能访问项目文件、网络和完整宿主回调，因此暂时无法直接承载需要联网的 GitLab 等复杂插件。

未来企业级版本可以进一步划分：

| 插件类型 | 运行方式 |
|---|---|
| 官方内置插件 | 进程内运行 |
| 企业完全可信插件 | 审核后进程内运行 |
| 第三方计算工具 | 隔离子进程 |
| 第三方联网插件 | 独立沙箱与受控网络代理 |
| 企业外部系统 | 受控 MCP 服务 |
| 未授权插件 | 禁止加载 |

---

### 七、云端化以后，外置插件怎么管理？

如果未来 Li-Agent 部署在企业云端，我更推荐增加一个**企业私有插件仓库**。

```mermaid
flowchart TD
    A[第三方开发者] --> B[提交插件]
    C[企业内部开发者] --> B

    B --> D[代码审核与安全检测]
    D --> E[签名与版本管理]
    E --> F[企业私有插件仓库]

    F --> G[企业管理员授权]
    G --> H[插件分发服务]

    H --> I[Worker A]
    H --> J[Worker B]
    H --> K[Worker C]

    I & J & K --> L[Plugin Runtime]
    L --> M[Harness]
    M --> N[Agent Core]
```

建议后续新增的目录：

```text
agent_server/
└── plugins/
    ├── registry.py           # 插件仓库管理
    ├── distribution.py       # 插件分发
    ├── version.py            # 版本管理
    ├── signature.py          # 签名验证
    ├── policy.py             # 企业授权策略
    ├── audit.py              # 插件审计
    └── revocation.py         # 插件撤销
```

Worker 侧：

```text
agent_worker/
└── plugins/
    ├── installer.py          # 插件安装
    ├── cache.py              # 插件缓存
    ├── verifier.py           # 完整性验证
    └── resolver.py           # 解析任务所需插件
```

现有的：

```text
coding_agent/
├── plugin_runtime/
└── harness/
```

继续承担插件运行和能力装配工作。

例如企业管理员可以配置：

| 部门 | 允许使用的插件 |
|---|---|
| 前端团队 | Figma、GitLab、Jira |
| 后端团队 | GitLab、数据库查询、API 文档 |
| 测试团队 | 自动化测试、浏览器测试 |
| 运维团队 | Kubernetes、日志查询 |

Worker 接收任务后，根据员工权限、项目授权和插件版本准备运行环境，由 Harness 装配本次任务实际允许使用的能力。

---

### 八、未来是否需要独立的 Plugin SDK？

**需要，这应该是你后续生态扩展的重要演进方向。**

当前插件开发者仍然需要依赖项目内部类型，例如：

```python
from agent_core.tools import Tool, ToolResult
```

长期来看，这样容易使第三方插件与主程序内部结构产生耦合。

建议逐步提取独立的公共 SDK。

```text
Li-Agent/
├── src/
│   ├── agent_ai/
│   ├── agent_core/
│   └── coding_agent/
│
├── packages/
│   └── li-agent-plugin-sdk/
│       ├── pyproject.toml
│       └── src/
│           └── li_agent_plugin/
│               ├── context.py
│               ├── tools.py
│               ├── events.py
│               ├── hooks.py
│               ├── types.py
│               └── testing.py
│
└── examples/
    └── plugins/
```

未来开发者可以通过稳定接口编写插件：

```python
from li_agent_plugin import PluginContext, Tool

def register(ctx: PluginContext):
    ctx.tools.register(...)
```

这样主程序内部即使进行重构，只要继续兼容公共 SDK 契约，第三方插件就能够保持兼容。

---

#### 九、总结：你的项目如何处理外置插件

如果在项目汇报或者面试中，可以这样回答：

> 对于外置插件，我在项目中设计了独立的 Plugin Runtime，通过静态描述文件和统一的注册入口实现插件动态发现、授权、加载和生命周期管理。
>
> 外置插件通过 PluginContext 获取宿主提供的扩展接口，可以注册工具、命令、事件监听器以及上下文扩展。Harness 在每轮运行时根据当前配置和权限策略，将允许使用的插件能力装配到 AgentCapabilities 中，最终提供给 Agent Core。
>
> 在安全方面，采用显式授权、能力声明以及受限插件进程隔离机制。未来企业云端化后，将进一步引入独立 Plugin SDK、企业私有插件仓库、版本管理、签名校验和沙箱机制，支持第三方插件的独立开发、安全分发与动态扩展。

整个架构可以总结为四句话：

- **Plugin SDK** 定义插件如何开发。
- **Plugin Registry** 管理插件如何分发。
- **Plugin Runtime** 管理插件如何加载和运行。
- **Harness** 决定当前 Agent 可以使用哪些插件能力。

你目前已经实现了后两者的主要基础能力，未来重点可以放在公共开发接口、插件分发和安全隔离上。

