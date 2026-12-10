# 分布式计算系统（JMS + ActiveMQ）

对应课件 **Lec-9-JMS.pdf** 第 12 页的 Programming Practice：

> Implement a distributed calculation system
> – Both clients and servers connected to the same ActiveMQ instance
> – Clients send calculation tasks（Add, subtract, multiply, divide, etc.）
> – Servers receive and perform calculation tasks, and print out results in the console

本项目就是这个练习的完整实现：一个可运行、可测试、可继续扩展的 Java 17 + ActiveMQ 5.18 工程。

---

## 1. 练习要求与实现对照

| 课件要求 | 本项目实现 |
| --- | --- |
| 客户端与服务端连接同一个 ActiveMQ 实例 | 两者都通过 `--url` 连接同一个 Broker；演示时由项目内嵌 Broker 提供 |
| 客户端发送计算任务 | `CalcClient` 把 `CalculationTask` 编码成 `TextMessage` 发到队列 `CALC.TASK.QUEUE` |
| 支持加、减、乘、除 | `Operator` 枚举实现四则运算，除法保留 16 位有效数字，除零返回错误结果 |
| 服务端接收并执行任务 | `CalcServer` 用 `MessageListener` 监听队列，多实例竞争消费 |
| 服务端把结果打印到控制台 | 每个任务打印一行：`[server-1] 12 + 3 = 15` |
| （加分项）客户端拿到结果 | 标准 JMS request/reply：临时队列 + `JMSReplyTo` + `JMSCorrelationID` |
| （加分项）水平扩展 | 同一队列可挂任意多个服务端，消息只会被其中一个消费，天然负载均衡 |

---

## 2. 架构

```
                        ┌──────────────────────────────┐
   发送任务              │        ActiveMQ Broker       │   竞争消费（点对点）
 ┌─────────┐  TextMessage │                              │  ┌────────────┐
 │ Client  │ ───────────▶ │  Queue: CALC.TASK.QUEUE      │─▶│  Server 1  │
 │         │              │                              │  └────────────┘
 │         │              │                              │  ┌────────────┐
 │         │              │                              │─▶│  Server 2  │
 │         │ ◀─────────── │  TemporaryQueue（每个客户端） │  └────────────┘
 └─────────┘   结果回执    └──────────────────────────────┘
        ▲                          ▲
        └──── JMSReplyTo ──────────┘   服务端把结果发回请求方声明的临时队列
```

* **任务队列**用点对点（Queue）模型：一条任务只能被一个服务端处理，不会重复计算。
* **结果回执**用请求/响应模式：客户端创建临时队列，服务端按 `JMSReplyTo` 回传，客户端按 `taskId` 关联。
* 服务端启动多个实例即可水平扩展；客户端完全不知道有几台服务器。

---

## 3. 快速开始

环境：**JDK 17+**、**Maven 3.9+**。无需预先安装 ActiveMQ，项目内置了 Broker。

```bash
cd 课程文件/java/distributed-calc-jms

# 编译 + 打包（会顺带跑测试）
mvn package

# 一键演示：内嵌 Broker + 两个服务端 + 一个客户端
java -jar target/jms-calc.jar demo
```

输出示例：

```
[demo] Broker 已启动: tcp://localhost:50916
[server-1] 已启动：broker=tcp://localhost:50916，队列=CALC.TASK.QUEUE，消费者=1
[server-2] 已启动：broker=tcp://localhost:50916，队列=CALC.TASK.QUEUE，消费者=1
[client] 发送 10 个任务，等待结果……

[server-2] 7 - 10 = -3
[server-1] 12 + 3 = 15
[server-1] 6 * 7 = 42
[server-2] 10 / 4 = 2.5
[server-1] 1 / 0 = 错误: 除数不能为 0
...

---- 客户端收到的结果 ----
任务         结果                处理节点  耗时(ms)
---------------------------------------------------------
12 + 3       15                  server-1  0
7 - 10       -3                  server-2  0
...
汇总：共 10 个任务，成功 9 个，失败 1 个，端到端耗时 5 ms
负载分布：server-1 处理 5 个，server-2 处理 5 个
```

也可以直接用脚本：

```bash
./run-demo.sh            # macOS / Linux
powershell -File .\run-demo.ps1   # Windows PowerShell
```

---

## 4. 分进程运行（更接近真实部署）

开四个终端，或把前三条命令放到后台：

```bash
# 1) Broker
java -jar target/jms-calc.jar broker --port 61616

# 2) 两个服务端（各自独立进程）
java -jar target/jms-calc.jar server --url tcp://127.0.0.1:61616 --name server-1
java -jar target/jms-calc.jar server --url tcp://127.0.0.1:61616 --name server-2

# 3) 客户端：发送任务并等待结果
java -jar target/jms-calc.jar client \
  --url tcp://127.0.0.1:61616 \
  --tasks "12+3,7-10,6*7,10/4,1/0,2.5*4,9/2,8/3"
```

常用参数：

| 命令 | 参数 | 说明 |
| --- | --- | --- |
| `demo` | `--tasks "12+3,..."` / `--count N` | 指定演示任务；默认 10 个，覆盖四则运算和除零 |
| `broker` | `--port`、`--host`、`--persistent` | `--persistent` 把消息持久化到 `activemq-data/` |
| `server` | `--url`、`--name`、`--consumers N` | `--consumers` 是单个进程内的消费者数量（并发度） |
| `client` | `--url`、`--tasks`、`--count N`、`--no-wait`、`--timeout 10` | `--no-wait` 只发不等，结果看服务端控制台 |

---

## 5. 连接独立安装的 ActiveMQ

项目内置 Broker 只是为了少装一个软件；换成官方 ActiveMQ 时，客户端和服务端代码一行都不用改。

1. 下载 [ActiveMQ 5.18.x](https://activemq.apache.org/components/classic/download/) 并解压；
2. 启动：`bin/activemq start`（Windows 用 `bin\activemq.bat start`），默认监听 `tcp://0.0.0.0:61616`；
3. 管理台 <http://localhost:8161/admin>，默认账号密码 `admin/admin`，可在 Queues 页面看到 `CALC.TASK.QUEUE` 的进出队数量；
4. 运行本项目的 `server` / `client`，把 `--url` 指向 `tcp://127.0.0.1:61616`。

> 注意：ActiveMQ 6.x 改用了 `jakarta.jms` 包名，而本项目与课件一致使用 `javax.jms`（ActiveMQ 5.x）。若换 6.x，需要把 import 从 `javax.jms.*` 改为 `jakarta.jms.*`。

---

## 6. 消息协议

刻意不用 `ObjectMessage`（Java 原生序列化有安全与版本兼容问题，ActiveMQ 默认还会拒绝未知包），改用 `TextMessage` + JMS 属性：

**任务消息**

```
body:       "12 + 3"                       ← 人类可读，便于在管理台排查
properties: taskId, operator(+ - * /), left, right, createdAt
header:     JMSCorrelationID = taskId, JMSReplyTo = 客户端的临时队列
```

**结果消息**

```
body:       "12 + 3 = 15"  或  "1 / 0 = 错误: 除数不能为 0"
properties: taskId, status(OK/ERROR), value, error, serverId, elapsedMs, expression
```

这样设计的好处：消息体可读、结构稳定、不依赖序列化白名单；新增字段也不会破坏旧消费者。

---

## 7. 代码结构

```
distributed-calc-jms/
├── pom.xml                        Maven 构建（shade 打成可执行 jar）
├── maven-settings.xml             阿里云镜像（.mvn/maven.config 已自动引用）
├── run-demo.sh / run-demo.ps1     一键演示脚本
└── src/
    ├── main/java/com/example/jmscalc/
    │   ├── CalcApplication.java   命令行入口：demo / broker / server / client
    │   ├── model/                 Operator、CalculationTask、CalculationResult、Numbers
    │   ├── messaging/             JmsConfig（队列名等常量）、MessageCodec（消息编解码）
    │   ├── broker/EmbeddedBroker  内嵌 ActiveMQ Broker
    │   ├── server/CalcServer      监听队列、计算、打印、回执
    │   ├── client/CalcClient      发送任务、等待结果（临时队列 + Future）
    │   ├── demo/Demo              一键串起 Broker + 2 服务端 + 客户端
    │   └── cli/                   TaskParser（解析 "12+3"）、ConsoleTable（中文对齐表格）
    ├── main/resources/simplelogger.properties
    └── test/java/...              18 个单元/集成测试
```

---

## 8. 关键设计点（对应课件概念）

| 课件概念 | 在代码里的体现 |
| --- | --- |
| Queue（点对点） vs Topic（发布订阅） | 任务用 Queue：一条任务只能被一个服务端算一次；如果用 Topic，每台服务器都会重复计算 |
| Competing consumers | 多个 `CalcServer` 消费同一队列，Broker 负责分发 |
| 预取（prefetch） | 服务端把 `queuePrefetch` 设为 1。默认 1000 会让先连上的消费者“囤走”几乎所有任务，看不到负载均衡 |
| Request/Reply | `JMSReplyTo` + `TemporaryQueue` + `JMSCorrelationID`，这是 JMS 里实现 RPC 的标准做法 |
| 消息类型 | 用 `TextMessage` 而不是 `ObjectMessage`，避免反序列化安全问题和类版本耦合 |
| 消息头/属性 | `taskId`、`serverId`、`elapsedMs` 放在属性里，消费者可按属性过滤或做监控 |
| 投递模式 | 默认 `NON_PERSISTENT`（演示足够快）；`broker --persistent` 可观察持久化行为 |
| 异常处理 | 业务错误（除以 0）变成一条 ERROR 结果；格式错误的“毒消息”记录后丢弃，不阻塞队列 |

---

## 9. 测试

```bash
mvn test
```

| 测试类 | 覆盖内容 |
| --- | --- |
| `OperatorTest` | 四则运算、除法精度、除零异常、数字格式化 |
| `TaskParserTest` | `12+3` 等表达式解析、批量解析、非法输入 |
| `MessageCodecTest` | 任务/结果消息往返编解码、缺属性时拒绝解析 |
| `EndToEndTest` | 真实 Broker 上客户端→服务端→客户端全链路、只发不等模式 |
| `LoadBalancingTest` | 40 个任务被两个服务端共同处理 |
| `TimeoutTest` | 没有服务端时客户端超时并返回可读错误 |

---

## 10. 常见问题

**端口被占用**：`broker --port 61616` 失败时换端口，例如 `--port 61617`，客户端和服务端用同一个 `--url` 即可。

**客户端一直超时**：先确认 `server` 已启动、`--url` 一致；服务端日志里应出现 `已启动`。跨机器访问时 Broker 要监听 `0.0.0.0`（`--host 0.0.0.0`）并放行防火墙端口。

**只看到一台服务器在处理**：检查服务端是否设置了 `queuePrefetch=1`（`JmsConfig.CONSUMER_PREFETCH`）。默认预取会让第一个消费者独占消息。

**Maven 下载依赖很慢或失败**：项目里的 `.mvn/maven.config` 已把 `maven-settings.xml`（阿里云镜像）作为默认配置；如果你能直连 Maven Central，删掉 `.mvn/maven.config` 即可恢复默认。

**控制台中文乱码（Windows）**：运行时加 `-Dfile.encoding=UTF-8`，或在 PowerShell 里执行 `chcp 65001`。

---

## 11. 可以继续做的扩展

1. 把任务队列换成 **Topic**，再加一个监控消费者，观察“广播”和“竞争消费”的区别。
2. 用 **持久化订阅**（durable subscriber）让监控端离线期间也不丢消息。
3. 给任务加 **优先级**（`JMSPriority`）或延迟投递（ActiveMQ 的 `AMQ_SCHEDULED_DELAY`）。
4. 用 **JMS 事务**（`session.commit/rollback`）实现“算完才确认”，模拟服务端崩溃后的重投。
5. 用 **Spring `JmsTemplate` + `@JmsListener`** 重写，对比手写 JMS API 的差异（对应后续 Spring 课程）。
6. 加一个 **Web 前端**：提交表达式、轮询结果，把控制台程序变成小型在线计算服务。
