"""Generate the 20 local learning pages for the Coding Agent series.

Run from the project root with:
    python 生成脚本/build_agent_foundation_series.py

This script writes only the 20 pages listed below. It never reads article code
as executable instructions, reads user files, runs shell commands, or calls a
model API. Interactive examples use fixed in-page data only.
"""
from html import escape
from pathlib import Path
import re

import markdown

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / "文章"

# `basis` is deliberately explicit: a page title or table-of-contents entry is
# not treated as evidence for implementation details from the article body.
ARTICLES = [
    {
        "title": "Coding Agent 的命令系统", "slug": "cli", "basis": "正文全文已在内置浏览器读取",
        "sections": """## 这一篇解决什么

系列从玩具级 Coding Agent 继续向 CLI 工具演进。文章把 `/new`、`/status`、`/help`、`/exit` 和 `/api-detail` 加到终端交互层，让用户能管理会话并查看运行信息。

## 命令路由与会话状态

主循环先判断输入是否以 `/` 开头。命令从注册表查找并调用对应处理器；普通输入才交给 Agent。`SessionState` 集中保存对话历史、token 计数和最近一轮 API 记录，命令通过同一个状态对象完成读取或重置。

## 查看 Agent 内部调用

`/api-detail` 依靠模型请求前后的 Hooks 记录请求消息数、工具列表、最后一条消息、结束原因、响应 part 类型和 token 用量。工具调用会让一次用户输入触发多轮模型请求，工具结果也会继续进入上下文。文章还用 Rich 和 prompt_toolkit 改善终端着色、Markdown 渲染、编辑和历史输入。

## 关键结论

把命令解释和 Agent 调用分成两条路径；把跨轮次数据放进显式状态；通过注册表扩展命令，避免主循环随命令增长而膨胀。""",
        "demo": ["输入被路由到斜杠命令", "命令处理器读取或更新 SessionState", "普通文本进入 Agent 循环", "Hooks 汇总本轮 API 调用"],
    },
    {
        "title": "Agent 循环的逐步输出", "slug": "realtime-output", "basis": "站内文章摘要与章节目录可见，细节未在本轮逐段核对",
        "sections": """## 同步调用的问题

`run_sync()` 会等 Agent 循环结束后才返回。用户在等待期间看不到模型思考、工具调用和工具结果，长任务容易显得没有响应。

## 把循环展开

逐步输出的核心做法是自行驱动 SDK 暴露的迭代接口：进入一次模型请求、读取返回节点、执行可能出现的工具、把工具结果续回循环，并在每个节点完成时立即渲染。文章目录围绕 `agent.iter()`、节点类型、节点数据以及从同步入口改为迭代入口展开。

## 节点与输出边界

把内部循环拆开后，开发者能观察控制流，也能在节点边界插入展示、权限检查等逻辑。终端实时显示并不意味着模型输出可信；工具仍应经过独立检查。""",
        "demo": ["创建一次模拟运行", "收到模型文本事件", "收到工具调用事件", "显示工具结果并结束本轮"],
    },
    {
        "title": "Agent 的错误处理与重试", "slug": "error-handling", "basis": "站内文章摘要与章节目录可见，细节未逐段核对",
        "sections": """## 三层错误处理

可见摘要指出，文章从 API 请求层、工具执行层和主循环层分别处理异常：API 请求自动重试；工具层设置两道防线；主循环作为最后一道安全网，避免异常直接退出。

## 错误类型与工具防线

章节目录区分错误码、环境错误与模型行为错误，并列出已知错误由工具处理、Hook 捕获未知异常等内容。由此可确认文章按错误来源分层；每一类具体判断规则和代码仍需对照正文核验。

## 核对边界

以上只整理当前可见的摘要与目录，不补写重试次数、退避参数或错误映射等未核实细节。离线演示中的错误与重试完全是预设流程。""",
        "demo": ["模拟一次工具参数错误", "将错误整理成工具结果", "模型修正后再次尝试", "达到上限后停止并显示失败"],
    },
    {
        "title": "持久化聊天记录", "slug": "resume", "basis": "站内摘要与章节目录可见，细节未逐段核对",
        "sections": """## 为什么要持久化

只把消息保存在进程内存里，退出程序后就无法继续工作。持久化会话让 CLI 能列出历史记录并恢复某个会话。

## 文章可见的存储方式

可见摘要指出，每个 session 保存为一个 JSONL 文件，存放在项目专属目录；每轮结束后把新消息追加到文件。`/resume` 列出当前项目的会话，供用户选择并恢复。章节目录还提到 session 文件结构、序列化和 questionary 选择界面。

## 核对边界

以上根据当前可见摘要和章节目录整理。具体字段、恢复错误处理和命令交互细节没有逐段核对，不在这里补写。""",
        "demo": ["创建模拟会话", "追加两条消息记录", "列出可恢复会话", "选择会话并恢复消息时间线"],
    },
    {
        "title": "工具调用的权限检查", "slug": "permission", "basis": "站内正文简介与章节目录可见，细节未逐段核对",
        "sections": """## 检查必须在执行前

模型提出工具调用后，程序不能直接执行。权限判断应位于分发器调用工具处理函数之前，否则检查发生时副作用已经产生。

## 文章列出的权限模式

可见正文列出 `default`、`acceptEdits` 和 `bypass`：默认模式自动允许读取、对写入和命令询问；`acceptEdits` 自动允许读写、命令仍询问；`bypass` 全部放行。章节目录还提到在工具执行前拦截、工具自检和用 Shift+Tab 切换模式。

## 核对边界

以上依据当前可见的正文简介和目录。权限检查的代码实现与每类工具的实际判断细节未逐段核对。""",
        "demo": ["选择一个只读操作", "在执行前计算风险", "将高风险动作转为待确认", "拒绝动作不进入执行器"],
    },
    {
        "title": "auto 模式自动进行权限审批", "slug": "auto-mode", "basis": "站内文章简介与章节目录可见，细节未逐段核对",
        "sections": """## 自动审批的目标

自动模式尝试在减少逐项确认的同时，仍保留权限边界。它描述的是审批流程如何作出决策，不等同于给所有工具无条件放行。

## 文章介绍的做法

可见简介称，auto 模式会把待审批的工具调用交给另一个 LLM reviewer，由 reviewer 放行安全操作并拦截危险操作。简介还提出两个关键问题：给 reviewer 什么请求与上下文，以及如何避免模型或文件内容诱骗 reviewer。

## 本地练习范围

下方演示只对预设动作套用静态规则，不连接模型或真实工具。Reviewer 的提示词、上下文构造和防诱骗实现没有逐段核对，因此不在笔记中补造。""",
        "demo": ["静态规则读取操作类型", "低风险只读动作通过", "不确定动作进入确认", "危险动作保持拒绝"],
    },
    {
        "title": "可靠的文件编辑工具", "slug": "file-edit", "basis": "站内摘要与章节目录可见，原文细节未在本轮逐段核对",
        "sections": """## 从覆盖写入到受控编辑

简单的 `write_file` 会整体覆盖文件，模型可能基于过时或幻觉内容误改。站内可见摘要指出，本文为 Agent 增加会话级 `readFileState`，并实现 `read_file`、`write_file` 与 `edit_file` 的协作。

## 编辑前置条件

可见章节目录包括先读后写、mtime 防覆盖、唯一匹配、重新读取后替换，以及让多个编辑排队。这些标题体现出编辑需要确认文件状态和匹配范围，避免并发覆盖或把替换应用到错误位置。

## 权限连接

目录还提到把 `edit_file` 加入权限模式。编辑属于写操作，应纳入现有授权流程。具体状态结构和校验算法未在本轮阅读全文，以上仅整理已可见的摘要和目录。""",
        "demo": ["读取内存中的示例文本", "检查目标片段是否唯一", "预览修改差异", "仅更新演示内存副本"],
    },
    {
        "title": "用 @ 引用文件", "slug": "file-mention", "basis": "站内正文简介与章节目录可见，细节未逐段核对",
        "sections": """## 显式引入上下文

`@` 引用把用户指定的文件作为任务上下文，而不是仅告诉 Agent 去猜测或搜索位置。它能让任务输入直接关联到目标材料。

## 进入对话历史

站内后续章节可见，这类引用在实现上会被组织成类似文件读取的消息，并登记到会话状态；上下文压缩章节也提及复用 `build_mention_messages`。这让“用户引用”和工具读取的上下文形式能够衔接。

## 大小与权限

引用能力需要限定可访问范围，处理不存在、过大或无权访问的目标，并留意内容会消耗上下文预算。此页面演示只从内置样例库选择固定条目，不访问磁盘。原文实现细节待浏览器正文核对。""",
        "demo": ["从固定示例列表选择条目", "生成一个引用标记", "把样例文本放入模拟消息", "展示输入上下文构成"],
    },
    {
        "title": "更灵活的上下文注入机制", "slug": "context-injection", "basis": "站内正文开头与章节目录可见，未逐段核对完整正文",
        "sections": """## Agent 为什么需要项目上下文

文章开头举出项目规范、外部修改、日期和工作目录等信息，指出依赖 Agent 主动运行命令会消耗 token。对于常用信息，可以自动注入，让 Agent 在开始时掌握项目概况。

## 三类上下文

可见正文把注入内容分为静态 system prompt、依赖工作目录或日期等环境信息的动态 system prompt，以及与当前对话状态有关、作为普通消息插入的实时系统提醒。目录还列出读取项目约定、发现文件被外部修改、在请求前注入提醒等场景。

## 核对边界

以上依据可见正文开头和章节目录整理。具体采集实现与后续代码未逐段核对。""",
        "demo": ["查看固定的系统规则层", "追加项目与会话上下文", "切换本轮任务材料", "观察注入顺序和预算变化"],
    },
    {
        "title": "让 Agent 主动向你提问", "slug": "ask-user-question", "basis": "正文全文已在此前内置浏览器读取",
        "sections": """## 把澄清做成工具

当需求存在多种合理实现时，Agent 可以通过 `ask_user_question` 工具向用户提出结构化选择题。工具返回的答案再作为普通工具结果进入 Agent 循环，模型据此继续工作。

## 问题结构与交互

文章用 `Question` 和 `QuestionOption` 描述题目、简短标签、选项说明和是否多选；界面支持逐题切换、选择并提交，也自动提供自定义回答入口。工具校验题目数量和选项数量，不合规时给模型返回可重试错误。

## 取消和调用时机

取消时返回明确状态，要求 Agent 等待用户后续指示，不能把取消误解成授权自行决定。工具描述负责说明何时使用，system prompt 负责鼓励在歧义或方向不确定时提问。演示仅在页面内模拟问答，不连接模型。""",
        "demo": ["展示一道静态澄清题", "选择一个预置答案", "将答案格式化为工具返回值", "展示 Agent 可继续使用的结果"],
    },
    {
        "title": "让 Agent 跟踪多步任务", "slug": "task-management", "basis": "站内正文简介与章节目录可见，细节未逐段核对",
        "sections": """## 把计划从对话里移出来

文章指出，多步计划若只混在历史消息中，长对话或上下文压缩时容易丢步骤，用户也不容易看出进度。正文简介提出把计划存成独立、可见的任务列表。

## 任务管理工具

可见章节目录提到四个任务工具、持久化任务、system-reminder 注入和让任务对用户可见。工具的具体名称、参数和持久化结构没有在可见简介中展开，本文不补写。

## 离线演示

演示使用页面内置的固定任务列表，显示完成项和剩余项，不启动模型或后台任务。""",
        "demo": ["创建一个固定目标", "标记一个阶段已完成", "显示剩余任务和阻塞项", "生成下一步状态摘要"],
    },
    {
        "title": "给 Agent 加上长期记忆", "slug": "memory", "basis": "站内正文简介与章节目录可见，未逐段核对完整正文",
        "sections": """## 文章选择的记忆方式

正文简介说明，本篇为 Coding Agent 采用文件式记忆：每条记忆是人可读的 Markdown 文件。文章把它与向量式记忆作对比，并认为个人 Agent 的项目约定和偏好数量较少，适合文件方式。

## 目录可见的流程

章节目录列出单条记忆文件、教模型使用记忆、索引常驻而正文按需召回、后台提炼和定期合并。具体索引格式、提炼提示与合并策略没有逐段核对，因此不在这里展开。

## 离线演示

本地只用预置样例展示“索引—按需查看—合并”的概念流程，不读取用户资料或本地记忆文件。""",
        "demo": ["筛选一个预置候选事实", "放入临时记忆列表", "按主题召回记录", "标记过期并移出当前视图"],
    },
    {
        "title": "支持 rewind 回退对话和代码", "slug": "rewind", "basis": "站内正文开头与章节目录可见，未逐段核对完整正文",
        "sections": """## `/rewind` 的用途

文章介绍 `/rewind` 用于回退对话和代码。选择一条历史消息后，可以只回退对话、只回退文件，或两者一起回退。对话历史可通过截断消息列表回到旧位置；文件回退则需要在 Agent 工作时记录改动。

## 文件版本思路

可见章节目录列出 undo log 与文件备份两种思路，并提到修改文件时写入 `versions`、每轮用户对话创建 `checkpoint`、按检查点恢复。

## 核对边界

以上根据可见正文开头和章节目录整理。具体版本存储格式、恢复算法和失败处理尚未逐段核对。本地演示仅在内存中切换虚拟时间线。""",
        "demo": ["查看三条模拟时间线事件", "选中一个虚拟检查点", "预览对话和虚拟文件状态", "回退页面内存中的演示状态"],
    },
    {
        "title": "支持 compact 压缩上下文", "slug": "compact", "basis": "站内正文摘要与大量章节内容可见，浏览器全文未逐段核对",
        "sections": """## 为什么压缩

Agent 每轮会携带不断增长的对话历史。上下文变长会增加请求成本和延迟，触及模型窗口上限后还可能无法继续。可见正文介绍了手动 `/compact` 与接近上限时的自动压缩。

## 压缩流程

站内可见内容描述：使用一个不带工具的 summarizer 生成结构化摘要；压缩前归档完整会话；用摘要重建短历史；再恢复有限数量的近期文件上下文。自动压缩根据最近响应的 usage 估算上下文，并为摘要输出预留空间。

## 失败和历史保留

可见正文提到自动压缩失败有次数上限，完整记录存到独立归档目录，摘要可以指向原始记录供后续查找。此稿按可见摘要整理，未逐行核验所有实现代码和阈值。""",
        "demo": ["查看固定长对话和估算占用", "生成页面内的短摘要", "保留最近任务状态", "对比压缩前后示例长度"],
    },
    {
        "title": "给 Agent 注册 MCP server", "slug": "mcp", "basis": "站内正文简介与章节目录可见，未逐段核对完整正文",
        "sections": """## 从硬编码改为配置注册

文章简介指出，早期客户端把 Server 启动命令写死在代码里；本篇改为自动读取项目根目录的 `.mcp.json`，启动时连接配置中的 Server，并通过 `/mcp` 命令查看状态。

## 目录列出的接入问题

章节目录提到读取配置并连接 Server、两级配置与就近覆盖、启动时连接、把工具交给 Agent、工具重名处理、读取 Server 自带说明，以及权限审批。配置字段和每项处理规则未逐段核对。

## 本地演示

下方展示固定的虚拟注册表和工具清单，不读取真实 `.mcp.json`、不启动 MCP 进程，也不访问网络。""",
        "demo": ["注册一个虚拟 Server", "读取固定的 tools/list 清单", "选择一项模拟 tools/call", "展示本地预置结果"],
    },
    {
        "title": "让 Agent 在后台运行命令", "slug": "background", "basis": "站内正文简介与章节目录可见，未逐段核对完整正文",
        "sections": """## 长命令的后台处理

文章简介以固定 10 秒超时为例说明长命令的问题，并介绍 `run_in_background`：长任务进入后台后立即返回任务 ID；结束后把通知送进模型上下文，由 Agent 再向用户汇报。

## 通知时机

目录区分 Agent 忙碌时和空闲时收到完成通知的情况，并讨论如何引导模型使用后台任务。具体 job 注册表、日志格式和通知调度实现未逐段核对。

## 安全演示

离线演示只模拟任务状态和预置输出，不执行 shell 命令。""",
        "demo": ["提交一个模拟任务", "任务进入后台运行状态", "查看进度与预置输出", "收取结果并标记完成"],
    },
    {
        "title": "实现 Sub Agent 机制", "slug": "subagent", "basis": "站内正文简介与章节目录可见，未逐段核对完整正文",
        "sections": """## 独立上下文中的委托任务

文章简介将 Sub Agent 描述为承接探索代码库、审查代码等独立任务的 Agent：它在自己的上下文中工作，最后返回报告，主 Agent 的上下文不必保留中间过程。

## 复用后台任务机制

可见正文提到新增 `run_agent` 工具，并复用前一篇建立的后台 job 注册表、日志和通知机制。章节目录还列出权限审批和自定义 Agent 类型；具体实现没有逐段核对。

## 离线演示

本地页面只展示预置任务卡和静态结果，不启动子 Agent、模型或任何工具。""",
        "demo": ["将固定任务拆成两个子任务", "查看每个虚拟 Agent 的任务卡", "加载预置完成结果", "由主任务汇总状态"],
    },
    {
        "title": "让 Agent 监听外部事件", "slug": "monitor", "basis": "站内正文简介与章节目录可见，未逐段核对完整正文",
        "sections": """## 从一次完成通知到持续事件

文章把后台 job 的完成通知和 Monitor 作了区分：前者在任务结束时通知一次；Monitor 把命令的非空输出行转为事件，持续推送给模型。简介举出监视日志中 ERROR 行的例子。

## 事件如何进入对话

可见正文指出，Monitor 事件可以主动激活 Agent，不必等待用户发消息；章节目录还提到事件过多时的处理、事件过滤，以及区分事件推送和用户回复。具体队列和过滤代码未逐段核对。

## 本地演示

页面用预置事件样例模拟持续通知，不运行监控命令、不监听文件或网络。""",
        "demo": ["选择固定事件样例", "将事件放入本地模拟队列", "按顺序投递到会话时间线", "标记事件已处理"],
    },
    {
        "title": "支持图片输入", "slug": "image", "basis": "站内正文简介与章节目录可见，未逐段核对完整正文",
        "sections": """## 图片成为 Coding Agent 的输入

文章简介指出，系列 Agent 原本只接通文本输入；截图能直接表达报错和界面问题，因此本篇为 Agent 增加图片输入。简介提到所用模型具备理解文字和图片的能力。

## 目录可见的图片路径

章节目录包括图片如何发给模型、把图片传递给 Agent、快捷键粘贴、用 `@` 引用图片，以及 `read_file` 读取图片。具体图像内容块格式和图片读取代码未逐段核对。

## 安全离线演示

页面只展示内置 SVG 占位图和模拟消息块，不打开文件选择器、不读取用户本地图片、不调用视觉模型。""",
        "demo": ["加载页面内置的 SVG 示意", "显示一条文本内容块", "显示一条图像占位块", "组合为多模态消息预览"],
    },
    {
        "title": "渐进式加载 Skills", "slug": "skill", "basis": "站内正文简介与章节目录可见，未逐段核对完整正文",
        "sections": """## 先给轻量目录

文章简介说明，装有几十个 Skill 时不应把每份 `SKILL.md` 全部塞进上下文。模型先拿到轻量目录；需要某项 Skill 时再读取完整说明书，说明书引用的资料和脚本也按需使用。

## 发现和加载

章节目录列出让 Agent 发现 Skills、实现 `load_skill` 工具等内容。目录如何构建、匹配和校验未逐段核对，因此本文不补写扫描与解析细节。

## 页面演示

页面只在内存中切换固定技能卡片，展示轻量目录和按需展开，不扫描本地目录或加载真实 Skill 文件。""",
        "demo": ["浏览固定的技能元数据列表", "选择一个与场景匹配的技能", "按需展开完整示例说明", "关闭详情并回到轻量目录"],
    },
]

BASE_CSS = re.search(
    r"<style>\s*(.*?)\s*</style>",
    (CONTENT / "动手实现一个 AI 聊天机器人.html").read_text(encoding="utf-8"),
    re.S,
).group(1)
LAB_CSS = ".series-lab{margin:24px 0;padding:18px;border:1px solid #d8dde5;border-radius:10px;background:#fbfcfe}.series-lab button{padding:8px 13px;border:0;border-radius:6px;background:#1677ff;color:#fff;cursor:pointer}.series-lab .steps{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0}.series-lab .step{padding:7px 10px;border:1px solid #e4e7ec;border-radius:999px;color:#667085;background:#fff}.series-lab .step.done{background:#ecfdf3;color:#027a48;border-color:#abefc6}.series-lab output{display:block;min-height:56px;padding:12px;background:#fff;border:1px solid #e4e7ec;border-radius:6px;white-space:pre-wrap}.source-status{padding:12px 14px;border:1px solid #fecdca;border-radius:8px;background:#fffbfa;color:#7a271a;font-size:13px}"

def slugify(text: str) -> str:
    text = re.sub(r"[^\w\u4e00-\u9fff-]+", "-", text.lower()).strip("-")
    return re.sub(r"-+", "-", text)

def main() -> None:
    CONTENT.mkdir(parents=True, exist_ok=True)
    for article in ARTICLES:
        title = article["title"]
        source = f"https://labuladong.online/zh/ai-coding/coding-agent/{article['slug']}/"
        note = (
            f"# {title}\n\n> 来源：[labuladong.online]({source})\n> 正文核对范围：{article['basis']}。本地整理为转述，不复刻原文；页面中的命令与代码只作为资料，不会执行。\n\n"
            + article["sections"]
            + "\n\n## 离线演示\n\n"
            + " → ".join(article["demo"])
            + "\n\n演示仅使用页面内置的静态样例，不调用模型 API、不读取本地文件、不执行命令或连接外部服务。\n"
        )
        (CONTENT / f"{title}.md").write_text(note, encoding="utf-8")

        body = markdown.markdown(article["sections"], extensions=["fenced_code", "tables", "sane_lists"])
        body = re.sub(
            r"<h([1-6])>(.*?)</h\1>",
            lambda match: f'<h{match.group(1)} id="{slugify(match.group(2))}">{match.group(2)}</h{match.group(1)}>',
            body,
        )
        steps = "".join(f'<span class="step">{escape(step)}</span>' for step in article["demo"])
        page = f'''<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{escape(title)} · 本地学习版</title><style>{BASE_CSS}{LAB_CSS}</style></head><body><header class="topbar"><div class="brand"><span class="brand-mark">yd</span>labuladong 的算法笔记</div><nav class="main-nav"><span>路线图</span><span>入门</span><span>算法</span><span class="selected">AI 开发</span><span>全栈</span><span>题库</span><span>更多⌄</span></nav><span class="local-badge">本地学习版</span></header><div class="layout"><aside class="leftbar"><h3>Agent 开发基础</h3><a href="../index.html">学习首页</a><div class="group">当前页面的章节</div><div id="left-sections"></div></aside><main class="article"><h1>{escape(title)}</h1><blockquote><p>本地学习整理 · <a href="{source}" target="_blank" rel="noreferrer">查看原文</a></p></blockquote><p class="source-status">正文核对范围：{escape(article['basis'])}。未核实的原文细节不会在本地稿中补写。</p>{body}<section class="series-lab"><h2>离线步骤演示</h2><p>逐步查看与本文主题对应的静态流程。所有状态仅保存在当前页面。</p><div class="steps">{steps}</div><button type="button" id="next-step">下一步</button> <button type="button" id="reset-step">重置</button><output id="demo-output" aria-live="polite">准备开始：{escape(article['demo'][0])}</output></section><div class="footer-note">离线演示只处理页面内置样例，不调用模型 API、不读取用户文件、不执行命令。</div></main><aside class="rightbar"><strong>此页内容</strong><nav id="toc"></nav></aside></div><script>(()=>{{const steps=[...document.querySelectorAll('.series-lab .step')],out=document.querySelector('#demo-output');let index=0;document.querySelector('#next-step').addEventListener('click',()=>{{if(index<steps.length)steps[index].classList.add('done');out.textContent=index<steps.length?steps[index].textContent:'流程完成；页面状态仍只在内存中。';index=Math.min(index+1,steps.length)}});document.querySelector('#reset-step').addEventListener('click',()=>{{index=0;steps.forEach(step=>step.classList.remove('done'));out.textContent='准备开始：'+steps[0].textContent}});const heads=[...document.querySelectorAll('.article h2,.article h3')],toc=document.querySelector('#toc'),left=document.querySelector('#left-sections');for(const head of heads){{const link=document.createElement('a');link.href='#'+head.id;link.textContent=head.textContent;toc.append(link);left.append(link.cloneNode(true))}}}})();</script></body></html>'''
        (CONTENT / f"{title}.html").write_text(page, encoding="utf-8")
    print(f"Created/updated {len(ARTICLES)} Agent foundation article pairs under {CONTENT}")

if __name__ == "__main__":
    main()
