> 原文：[https://labuladong.online/zh/ai-coding/basics/agent-sdk-comparison/](https://labuladong.online/zh/ai-coding/basics/agent-sdk-comparison/)

# 其他主流 Agent SDK 对比

在 [用 Agent SDK 重写编程 Agent](https://labuladong.online/zh/ai-coding/basics/agent-sdk/) 里，我们用 Pydantic AI 重写了编程 Agent 的代码。

但 Pydantic AI 只是众多 Agent SDK 中的一个，市面上还有几个主流的 SDK 各有侧重：OpenAI Agents SDK 的 Handoff、LangGraph 的图、CrewAI 的角色协作。

它们的本质都是 Agent 循环（模型 + 工具 + 循环），但是不同 SDK 针对不同场景做了优化，所以设计理念和 API 风格各不相同。

这一篇就横向对比一下，通过实际的代码让你直观地感受到各个 Agent SDK 的特色，以及它适合去做的事情和场景。

## OpenAI Agents SDK：多 Agent 流转

[Pydantic AI](https://labuladong.online/zh/ai-coding/basics/agent-sdk/) 是「一个 Agent 配一堆工具」的范式。OpenAI Agents SDK 走的是另一条路：**多个独立的 Agent 互相接力**。

每个 Agent 有自己的 `instructions` 和工具，互相之间用 Handoff 机制做转交。设计哲学很像公司里的客服分流：用户先打到总台，总台听完问题转给计费专员或技术支持，专员接手后再独立和用户对话。

核心就三个概念：`Agent` 定义一个角色，`handoff_description` 描述这个角色擅长什么（给路由器看的），`handoffs` 列表声明这个 Agent 可以把对话转交给谁。

下面这段代码定义一个客服分流场景，Triage Agent 接收用户问题，决定转给 Billing 还是 Technical 中的哪一个（需要先 `pip install "openai-agents[litellm]"`）：

```
import asyncio
import os
import sys

from agents import Agent, Runner, set_tracing_disabled
from agents.extensions.models.litellm_model import LitellmModel

API_KEY = os.environ["API_KEY"]
# 关闭默认的 OpenAI tracing 上报
set_tracing_disabled(True)

# 统一用 DeepSeek 模型，通过 LiteLLM 接入
model = LitellmModel(model="deepseek/deepseek-flash", api_key=API_KEY)

# 计费专员
billing_agent = Agent(
    name="Billing",
    handoff_description="处理扣款、退款、订阅相关问题",
    instructions="你是计费专员，只回答付款、退款、订阅相关问题，回答简短具体。",
    model=model,
)

# 技术支持
technical_agent = Agent(
    name="Technical",
    handoff_description="处理 APP 故障、登录问题、bug 反馈",
    instructions="你是技术支持，只回答 APP 使用、bug 排查问题，最多给 3 条排查建议，每条一句话。",
    model=model,
)

# 分流入口
triage_agent = Agent(
    name="Triage",
    instructions=(
        "你是客服调度员，根据用户问题类型把请求转交给合适的同事："
        "计费相关交给 Billing，技术问题交给 Technical。"
    ),
    handoffs=[billing_agent, technical_agent],
    model=model,
)

async def main():
    # 从命令行参数读用户问题
    question = sys.argv[1]
    print(f"用户: {question}")
    result = await Runner.run(triage_agent, question)
    # last_agent 是最终接管对话的那个 Agent
    print(f"接管者: {result.last_agent.name}")
    print(f"回复: {result.final_output}")

asyncio.run(main())
```

把脚本保存为 `customer_service.py`，先用一个计费相关的问题跑一下：

```
export API_KEY="你的 DeepSeek API Key"
python customer_service.py "我的卡这个月被重复扣了两次款，怎么办？"
```

输出：

```
用户: 我的卡这个月被重复扣了两次款，怎么办？
接管者: Billing
回复: 请提供您的订单号或交易记录截图，我会核实重复扣款并安排退款。
```

再换一个技术问题跑一次：

```
python customer_service.py "APP 一打开就闪退，帮帮我"
```

输出：

```
用户: APP 一打开就闪退，帮帮我
接管者: Technical
回复: 请先尝试重启设备或清除APP缓存（设置→应用管理→存储→清除缓存），再重新打开应用。如果无效，请确认APP是否为最新版本，并从官方渠道重新下载安装。若仍闪退，请提供手机型号、系统版本和闪退发生前的具体操作步骤，以便进一步排查。
```

关键看 `接管者` 那一行。`Runner.run(triage_agent, ...)` 启动时是 Triage 在跑，但跑完之后 `result.last_agent` 已经变成了 Billing 或 Technical。

也就是说，第一次跑出来的回复明显是「计费口吻」（让你提供订单号、安排退款），第二次是「工程师口吻」（按步骤排查重启、缓存、重装），靠的是 Billing 和 Technical 各自的 instructions 在生效，Triage 的指令在 handoff 完成之后就已经不再参与对话。

底层机制其实就是 SDK 在 Triage 的工具列表里塞了几个特殊工具，每个对应一次 handoff。模型一旦调用了某个 handoff 工具，SDK 不再把工具结果追加到 Triage 继续循环，而是直接换上目标 Agent（带上它自己的 instructions），把到目前为止的对话历史一起交给它接着跑。

和 [Pydantic AI 的结构化输出](https://labuladong.online/zh/ai-coding/basics/agent-sdk/) 一样，借用的还是模型本来就有的工具调用能力，没有发明新机制。

那什么场景下 Handoff 比「单 Agent + 多个工具」更合适？答案是**不同分支需要完全不同的人格**。

客服调度场景里，计费专员需要严格的合规口吻，技术支持需要工程师口吻，要是塞到一个 Agent 里写 instructions，prompt 会越来越长还会互相干扰。每个 Agent 独立维护自己的 instructions 和工具就清爽很多。

类似的场景还有订单审批流（订单创建 → 库存确认 → 风控审查，每一步交给一个专门的 Agent）、面向不同语言用户的客服路由（先识别语言再转给对应语种的 Agent）等等。

## LangGraph：用图描述工作流

LangGraph 的抽象层级更低，它不预设「Agent」这个概念，而是让你**把工作流画成一张有向图**：每个节点是一个普通函数，边定义节点之间的流转关系，节点之间通过一个共享的 State 传数据。

这种抽象有什么用？前面两个 SDK（Pydantic AI、OpenAI Agents SDK）本质上都是「模型自己决定下一步做什么」的循环。

一旦你的流程出现「走完 A 必须等人审批，审批通过才能走 B，审批不通过则回到 A 重写」这种带暂停、带循环、带条件的工程结构，让模型自己决策就不太可控了。LangGraph 让你把这些控制流明确画出来。

最能体现这点的是它的 **Checkpointer + Interrupt** 机制：图执行到某个节点可以主动暂停，把当前状态持久化下来，等外部输入到了再恢复执行。

下面用一个邮件审批的例子演示。流程是：模型写一版草稿，暂停等人工审核；人工要么打 approve 通过，要么给修改意见让模型重写。整张图的节点和边长这样：

![原文示意图](../原文/资源/649d45daaaaa1b8baaf0.svg)

代码实现如下（需要先 `pip install langgraph langchain-openai`）：

```
import os
from typing import TypedDict

from langchain_openai import ChatOpenAI
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.graph import END, START, StateGraph
from langgraph.types import Command, interrupt

# DeepSeek 提供 OpenAI 兼容接口，直接用 ChatOpenAI 改 base_url 即可
llm = ChatOpenAI(
    base_url="https://api.deepseek.com/v1",
    model="deepseek-flash",
    api_key=os.environ["API_KEY"],
)

# 整张图共享的状态
class State(TypedDict):
    topic: str       # 邮件主题
    draft: str       # 当前草稿
    feedback: str    # 上一轮的修改意见
    approved: bool   # 是否通过审批

# 节点 1：根据主题（和上一轮反馈）生成邮件草稿
def write_email(state: State) -> dict:
    if state.get("feedback"):
        # 已有上一版草稿和修改意见，基于原文做修订
        prompt = (
            f"下面是上一版邮件草稿：\n{state['draft']}\n\n"
            f"修改意见：{state['feedback']}\n\n"
            "请基于上面的草稿和意见改写，要求 3 句话以内。"
        )
    else:
        # 首次生成
        prompt = f"写一封简短的邮件，主题：{state['topic']}。要求：3 句话以内。"
    resp = llm.invoke(prompt)
    return {"draft": resp.content}

# 节点 2：暂停等人工审批
# 人工要么打 approve 通过，要么给修改意见让模型重写
def human_review(state: State) -> dict:
    decision = interrupt({"draft": state["draft"]})
    if decision == "approve":
        return {"approved": True}
    return {"feedback": decision, "approved": False}

# 条件边：通过则结束，否则回到 write_email 重写
def route_after_review(state: State) -> str:
    return END if state["approved"] else "write_email"

builder = StateGraph(State)
# 创建图节点
# START 和 END 是 LangGraph 预定义的特殊节点，分别表示图的开始和结束
# 不需要我们手动创建
builder.add_node("write_email", write_email)
builder.add_node("human_review", human_review)

# 创建边连接节点
# 从 START 节点首先走到 write_email 节点
builder.add_edge(START, "write_email")
# 从 write_email 节点走到 human_review 节点
builder.add_edge("write_email", "human_review")
# 从 human_review 节点根据 route_after_review 函数的返回值
# 决定下一步走向哪个节点
builder.add_conditional_edges("human_review", route_after_review)

# InMemorySaver 保存执行进度，让 interrupt 暂停后能恢复
graph = builder.compile(checkpointer=InMemorySaver())
config = {"configurable": {"thread_id": "email-1"}}

# 第一次调用，跑到 interrupt 处会自动暂停
# 通过 result["__interrupt__"] 可以获取到模型输出的 draft 字段
result = graph.invoke({"topic": "祝团队周末愉快"}, config=config)
print("=== 第一版草稿 ===")
print(result["__interrupt__"][0].value["draft"])

# 模拟人工反馈，要求改口语化
result = graph.invoke(Command(resume="太正式了，改得更口语化、更轻松"), config=config)
print("\n=== 第二版草稿（按反馈重写）===")
print(result["__interrupt__"][0].value["draft"])

# 模拟人工通过
result = graph.invoke(Command(resume="approve"), config=config)
print("\n=== 已通过，最终邮件 ===")
print(result["draft"])
```

运行：

```
=== 第一版草稿 ===
主题：祝团队周末愉快
感谢大家这周的辛勤付出，周末好好放松一下！祝各位度过一个愉快而充实的周末，下周见！

=== 第二版草稿（按反馈重写）===
主题：祝大家周末愉快！
这周辛苦啦，周末好好放松一下吧～
祝各位吃好喝好玩好，下周见！😄

=== 已通过，最终邮件 ===
主题：祝大家周末愉快！
这周辛苦啦，周末好好放松一下吧～
祝各位吃好喝好玩好，下周见！😄
```

注意 `graph.invoke()` 一共被调用了三次。

第一次跑进 `human_review` 节点遇到 `interrupt()`，整个图**暂停**，当前 State 写进 Checkpointer。

这里 demo 用的 `InMemorySaver` 只把 State 存在进程内存里，进程退出就丢了；生产环境一般换成 `PostgresSaver` 等持久化实现持久化存储到数据库，这样即便暂停期间程序退出，下次重启还能照常恢复。

第二次调用 `graph.invoke(Command(resume="..."))` 时，LangGraph 通过 `thread_id` 找到上次暂停的会话，节点拿到 resume 的值后继续推进。

人工反馈不是 approve，条件边把执行流送回 `write_email` 节点重写一版，接着又跑进 `human_review` 在 `interrupt` 处停下。

第三次审批通过，resume 的值是 `"approve"`，`human_review` 把 `approved` 置为 True，条件边走到 `END`，整张图执行完毕。

这种「暂停 → 持久化 → 等外部信号 → 恢复」的能力是 LangGraph 区别于前两个 SDK 的关键。

LangGraph 适合的场景一般有这些共性：流程已经基本固定（不完全靠 Agent 自由发挥）、需要明确的人工卡点、可能有循环重试、要支持长时间运行和故障恢复。常见的例子是带审批的内容生产流水线、合规审查工作流等等。

但代价是抽象层级低、上手成本高。Agent 循环要自己用节点拼出来，State 要自己定义，对比 Pydantic AI 那种「一行 `run_sync` 跑完」的写法繁琐很多。

按照之前 [Agent 和 workflow 的区别](https://labuladong.online/zh/ai-coding/basics/workflow-vs-agent/) 里讲的，LangGraph 可能更像是一个 Workflow 框架。

## CrewAI：角色扮演式协作

CrewAI 和 OpenAI Agents SDK 一样是「多个 Agent」，但设计哲学完全不同。

OpenAI Agents SDK 是「专家接力」（一个 Agent 接管整段对话），CrewAI 是「组建团队」（多个 Agent 分工完成各自的 Task，再把结果传给下游）。

**它比 OpenAI Agents SDK 多了三个塑造身份的字段：`role`（职位）、`goal`（目标）、`backstory`（背景故事）**。

`Task` 是具体要做的事，绑定一个 Agent，可以通过 `context` 字段显式声明依赖上游 Task 的产出。

`Crew` 把 agents 和 tasks 组织起来，按 `Process.sequential` 顺序执行或 `Process.hierarchical` 让一个 manager Agent 调度。

下面是一个研究员 + 写作者协作的例子，研究员先调研一个主题列要点，写作者再根据要点写成短文（需要先 `pip install crewai`）：

```
import os

from crewai import LLM, Agent, Crew, Process, Task

llm = LLM(model="deepseek/deepseek-flash", api_key=os.environ["API_KEY"])

# 角色 1：研究员
researcher = Agent(
    role="技术研究员",
    goal="搜集某个技术主题的关键事实，整理成简明要点",
    backstory="你是经验丰富的技术研究员，擅长抓住一个主题的本质，不啰嗦。",
    llm=llm,
)

# 角色 2：写作者
writer = Agent(
    role="技术写作者",
    goal="把研究员的要点改写成易懂的短文",
    backstory="你擅长用通俗的语言解释技术概念，文字简洁有趣，避免堆砌术语。",
    llm=llm,
)

# 任务 1：调研
research_task = Task(
    description="调研 HTTP/2 相对 HTTP/1.1 的主要改进，整理 3-5 条要点。",
    expected_output="一个简短的要点列表，每条一句话。",
    agent=researcher,
)

# 任务 2：基于调研写一段短文
writing_task = Task(
    description="基于研究员的要点写一段 150 字以内的通俗介绍，不要列表，用一段流畅文字。",
    expected_output="一段 150 字以内的中文短文。",
    agent=writer,
    # 依赖 task 1 的输出
    context=[research_task],
)

crew = Crew(
    agents=[researcher, writer],
    tasks=[research_task, writing_task],
    process=Process.sequential,
)

crew.kickoff()
print("=== 研究员的要点 ===")
print(research_task.output.raw)
print("\n=== 写作者的成稿 ===")
print(writing_task.output.raw)
```

跑出来：

```
=== 研究员的要点 ===
HTTP/2 相对 HTTP/1.1 的五大关键改进
1. 二进制分帧层取代文本协议：将数据拆分为更细粒度的帧，支持多路复用，解决队头阻塞。
2. 多路复用：单一 TCP 连接可并行发送多个请求/响应，无需等待前一个完成，显著降低延迟。
3. 头部压缩（HPACK）：使用霍夫曼编码和动态表压缩头部，减少冗余开销，提升传输效率。
4. 服务器推送：服务器可主动推送客户端可能需要的资源（如 CSS/JS），减少后续请求。
5. 流优先级和依赖：允许设置请求优先级（如首屏优先），优化资源加载顺序。

=== 写作者的成稿 ===
HTTP/2 把原先基于文本的协议改成了二进制「帧」，就像把大包裹拆成小零件，可以在同一条连接里同时传输多个数据，互不干扰，彻底解决了 HTTP/1.1 里一个请求卡住后面都等着的「队头阻塞」问题。它还通过 HPACK 技术对头部进行压缩，减少了冗余信息和传输量。更贴心的是，服务器可以主动把客户端需要的文件（比如 CSS、JS）提前推过去，省得客户端再发一遍请求。同时，你可以为关键资源设置更高的优先级，让它们先被加载，页面打开自然更快。
```

两个 Agent 各自完成自己的 Task，研究员的产出通过 `context=[research_task]` 显式传给了写作者作为参考，这就是 CrewAI 的「分工协作」模式。

你可能会问：这和 OpenAI Agents SDK 的 Handoff 有什么本质不同？区别在于**控制流**。

Handoff 是 Triage 听完问题，把对话权完全交给 Billing，之后整个对话由 Billing 接管。CrewAI 是先让 researcher 完成任务、产出 A，再让 writer 拿着 A 完成任务、产出 B，两个 Agent 都没有接管对话权，控制流在 Crew 这层。

所以两者适合的场景也不一样：

- Handoff 适合「按问题类型分流，分到对应专家后由专家全程负责」的场景
- CrewAI 适合「明确知道每个角色负责哪段流程，按流水线串起来」的场景，比如多角色内容生产（调研 → 写作 → 校对）、模拟企业团队（产品 → 设计 → 工程评审）。

`backstory` 这个字段也很有意思。CrewAI 会把 `role`、`goal`、`backstory` 三段一起拼到 system prompt 里，其中 `backstory` 那段相当于给 Agent 一段「人物设定」。在创作类、内容类任务上，这种身份背景的描述比直接写 instructions 更稳定。

## 怎么选

四个 SDK 横向放在一起对比：

<table><thead><tr><th style="text-align: center;">维度</th><th style="text-align: center;">Pydantic AI</th><th style="text-align: center;">OpenAI Agents</th><th style="text-align: center;">LangGraph</th><th style="text-align: center;">CrewAI</th></tr></thead><tbody><tr><td style="text-align: center;">抽象层级</td><td style="text-align: center;">单 Agent + 工具</td><td style="text-align: center;">多 Agent 接力</td><td style="text-align: center;">图编排</td><td style="text-align: center;">角色团队</td></tr><tr><td style="text-align: center;">上手难度</td><td style="text-align: center;">低</td><td style="text-align: center;">低</td><td style="text-align: center;">高</td><td style="text-align: center;">低</td></tr><tr><td style="text-align: center;">核心特色</td><td style="text-align: center;">类型安全、模型抽象</td><td style="text-align: center;">Handoff、Guardrails、Tracing</td><td style="text-align: center;">循环、条件、中断恢复</td><td style="text-align: center;">角色扮演、流水线协作</td></tr><tr><td style="text-align: center;">典型场景</td><td style="text-align: center;">单个 Agent 完成任务</td><td style="text-align: center;">客服分流、专家系统</td><td style="text-align: center;">带审批的复杂工作流</td><td style="text-align: center;">多角色内容生产</td></tr></tbody></table>

选型一般这么看：自己写小工具、一个 Agent 加几个工具就能搞定，用 [Pydantic AI](https://labuladong.online/zh/ai-coding/basics/agent-sdk/)；需要对多个 Agent 进行任务分流，用 OpenAI Agents SDK；流程里有明确的人工卡点、循环重试、长时间运行，用 LangGraph；多个 Agent 按流水线分工协作做内容生产，用 CrewAI。

实际项目中也经常混搭。比如外层用 LangGraph 编排工作流，每个节点里调用 Pydantic AI 跑单个 Agent；或者把 CrewAI 的 Crew 当成 LangGraph 图里的一个节点用。

最后，这些 SDK 各具特色，但在底层都共享同一个内核（模型 + 工具 + Agent 循环），只是针对不同的场景做了不同的抽象而已。
