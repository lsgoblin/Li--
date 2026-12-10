# Li Skill 索引

本索引记录本文原有条目及后续明确安装的技能，不代表全部已安装技能的清单。已核实 8 个本地技能入口；另有 1 个占位项缺少名称和入口。

Agent 使用方法：先匹配 `description` 和 `whenToUse`，再读取对应 `skillFile`，按该技能的完整说明执行。本索引用于定位，不替代技能执行流程。`skills` 只包含已找到且已读取本地 `SKILL.md` 的技能；`missing` 中的记录不视为可用技能，缺失字段统一标注为字符串 `missing`。新安装技能将在下一轮对话可用。

```json
{
  "skills": [
    {
      "name": "ui-ux-pro-max",
      "purpose": "为 Web、移动端和桌面界面提供设计决策、实现指导与体验评审。",
      "whenToUse": "需要设计或实现页面和组件、选择风格配色字体、改善响应式与交互、检查无障碍、修复界面问题，或查询特定技术栈的 UI 实践时使用。",
      "description": "设计、实现、评审或修复 Web、移动端及桌面界面时调用，覆盖页面、组件、配色、字体、响应式、交互、无障碍、图表和技术栈实现指导。",
      "skillFile": "C:/Users/李/.agents/skills/ui-ux-pro-max/SKILL.md"
    },
    {
      "name": "ppt-master",
      "purpose": "生成、重建、编辑和美化可编辑 PPTX 演示文稿及可复用模板。",
      "whenToUse": "用户要求制作 PPT 或课件、按图片重建幻灯片、美化现有演示、填充原生 PPTX 模板、建立品牌或版式模板，或为演示添加旁白、动画及自运行视频时使用。",
      "description": "创建、重建、美化或编辑可编辑 PPTX，制作课件、填充原生模板、建立可复用演示模板，或为演示添加旁白、动画及自运行视频时调用。",
      "skillFile": "C:/Users/李/.codex/skills/ppt-master/SKILL.md"
    },
    {
      "name": "ponytail",
      "purpose": "在满足实际需求的前提下，以复用、标准库和平台原生能力简化代码与依赖。",
      "whenToUse": "编写、添加、重构、修复、审查或设计代码，以及选择库和依赖时使用；用户要求最简实现、减少样板或消除过度设计时也适用，不用于普通写作、翻译或总结。",
      "description": "编写、修复、重构、审查或设计代码及选择依赖时调用；优先复用现有代码、标准库和原生能力，减少不必要的抽象与依赖。适合最简实现和过度设计治理，不用于非编码任务。",
      "skillFile": "C:/Users/李/.codex/skills/ponytail/SKILL.md"
    },
    {
      "name": "gc-minimal-zine-poster-v0-1",
      "purpose": "将主题或参考内容转化为极简旧纸杂志海报，并同时交付生成图与最终提示词。",
      "whenToUse": "输入主题、句子、物件、情绪、文章概念、照片或内容简报，希望生成日式或韩式独立杂志感海报，强调大面积留白、旧纸印刷、小型主体和单一鲜明色彩锚点时使用。",
      "description": "将主题、句子、情绪、文章概念或照片生成日式或韩式极简杂志海报。采用竖版旧纸、大面积留白、稀疏文字和单一高饱和色锚点；交付生成图与最终提示词。",
      "skillFile": "C:/Users/李/.codex/skills/gc-minimal-zine-poster-v0-1/SKILL.md"
    },
    {
      "name": "photo-abstract-editorial",
      "purpose": "将一张原始照片与从其空间和色彩关系中提炼的抽象面板组合为竖向编辑作品。",
      "whenToUse": "已提供一张照片，希望保留原片内容，并在下方配上照片衍生的极简抽象构图和英文诗意标题时使用；原片只允许等比缩放或轻微裁切，不适用于要求重画照片或套用滤镜的任务。",
      "description": "以一张上传照片为唯一内容来源，保留原片，在下方拼接均匀象牙色抽象面板，并配原创英文短标题。抽象元素仅取自照片的空间、明暗和色彩关系；不重画或滤镜化原片。",
      "skillFile": "C:/Users/李/.codex/skills/photo-abstract-editorial/SKILL.md"
    },
    {
      "name": "humanizer",
      "purpose": "识别并改写文本中的 AI 写作模式，在保留原意和作者语气的同时使表达自然。",
      "whenToUse": "用户要求去除 AI 味、让文字更自然，或需要审阅文章、邮件、技术文档等文本中的套话、夸大表达、机械排比、冗余和格式化痕迹时使用；可提供作者写作样本以匹配语气。",
      "description": "审阅或改写带有 AI 套话、机械排比、夸大表达、冗余或格式化痕迹的文本，使其自然并保留原意；有作者样本时匹配其语气。修改文件时保留代码、数据和链接目标。",
      "skillFile": "C:/Users/李/.codex/skills/humanizer/SKILL.md",
      "repository": "https://github.com/blader/humanizer",
      "availability": "installed",
      "version": "3.1.0",
      "sourceNote": "用户已确认安装 blader/humanizer；已通过 skill-installer 从 GitHub 安装，并核对本地 SKILL.md 的名称和版本。"
    },
    {
      "name": "find-skills",
      "purpose": "根据用户的功能需求发现、筛选并协助安装适合的 agent 技能。",
      "whenToUse": "用户提出找一个能完成某项任务的技能、询问是否存在某类技能、希望扩展 agent 能力，或需要查找领域工具、模板与工作流但尚不知道具体技能名称时使用。",
      "description": "用户需要寻找能完成特定任务的技能或扩展 agent 能力时调用；从需求提取关键词，检索技能生态，核对来源与使用情况，提供用途、链接及安装方式，并按用户意愿协助安装。",
      "skillFile": "C:/Users/李/.codex/skills/find-skills/SKILL.md",
      "repository": "https://github.com/vercel-labs/skills",
      "availability": "installed",
      "sourceNote": "用户已确认安装；已通过 skill-installer 从 vercel-labs/skills 的 skills/find-skills 路径安装，并核对本地 SKILL.md。"
    },
    {
      "name": "excalidraw-diagram",
      "purpose": "根据文字描述绘制可编辑的 Excalidraw 技术图解、架构图和流程图，并导出 PNG 预览。",
      "whenToUse": "需要把技术概念、系统架构、工作流程或知识笔记转化为手绘风图解，或要求输出可继续修改文字、图形和箭头的 .excalidraw 文件时使用。",
      "description": "将文字描述转化为 Excalidraw 图解，组织布局、图形、箭头及具体示例，输出可编辑源文件和 PNG，并通过渲染检查文字溢出、连线和间距。手绘风任务按用户偏好统一使用中英文手写字体。",
      "skillFile": "C:/Users/李/.codex/skills/excalidraw-diagram/SKILL.md",
      "repository": "https://github.com/coleam00/excalidraw-diagram-skill",
      "availability": "installed",
      "fontPreference": "手绘风图解的全部文字（包括标题、说明、代码示例和页脚）使用 fontFamily: 5，即 Excalifont；中文使用配套的 Xiaolai 手写字体。此用户偏好优先于技能模板中 fontFamily: 3 的等宽字体默认值。",
      "sourceNote": "已通过 skill-installer 安装并读取本地 SKILL.md；已配置本地 Excalidraw 0.18.1 渲染组件及字体，生成 Redis 示例，完成 PNG 视觉检查，并确认全部 33 个文字元素采用手写字体、字体成功加载。"
    }
  ],
  "missing": [
    {
      "sourceMention": "需要有文件夹目录的架构师skills，目前占位",
      "name": "missing",
      "purpose": "missing",
      "whenToUse": "missing",
      "description": "missing",
      "skillFile": "missing",
      "reason": "原文明确标为占位，未提供具体技能名称、入口文件或可核实的功能说明。"
    }
  ]
}
```

本地核对范围：`D:/大三上`、`C:/Users/李/.codex/skills`、`C:/Users/李/.agents/skills`、`C:/Users/李/.codex/plugins/cache`。本地入口路径反映本机位置；若在其他环境读取本索引，需重新核实文件是否存在。确认入口存在不代表已完成全部功能或运行依赖的验证。

Humanizer 来源：[blader/humanizer 仓库说明](https://github.com/blader/humanizer)与 [SKILL.md](https://github.com/blader/humanizer/blob/main/SKILL.md)。已安装到本机并核对入口文件，尚未进行改写效果验证。

Find Skills 来源：[vercel-labs/skills 中的 SKILL.md](https://github.com/vercel-labs/skills/blob/main/skills/find-skills/SKILL.md)。已安装到本机并核对入口文件，尚未进行端到端检索验证。

Excalidraw Diagram 来源：[coleam00/excalidraw-diagram-skill](https://github.com/coleam00/excalidraw-diagram-skill)。已安装并完成 Redis 手绘图解的源文件生成、PNG 渲染和视觉检查；示例位于 `C:/Users/李/Desktop/日常tips/outputs/redis-excalidraw-demo/`。可编辑文件使用当前版本 Excalidraw 打开，手绘风任务统一采用 Excalifont / Xiaolai 中英文手写字体。

## 搜索链接

### [黑123 · 黑客松作品](https://hack123.henryht.sh/works)

- **用途：** 调研黑客松参赛选题、查找已有同类作品、参考项目实现与演示方式，并从作品入口进一步查看代码仓库、项目介绍及所属比赛。
- **何时使用：** 准备比赛选题、验证一个想法是否已有类似实现、寻找开源实现参考，或规划参赛作品的展示方式时使用。
- **搜索方式：** 输入作品、团队或黑客松关键词，并按应用方向、核心能力和产品形态筛选。例如查找教育学习方向的 Agent 作品，或开发者工具方向的代码生成项目。同类标签满足任意一个，不同类别同时满足。
- **使用结果：** 整理相关作品的名称、解决的问题、可参考的实现思路及原始链接；代码仓库、在线演示等入口以具体作品实际提供的内容为准。引用具体功能或复用代码前，继续核对项目原始说明与许可证。

页面用途与筛选说明已于 2026-10-23 核对；尚未逐个运行其中的项目。本链接为外部检索资源，不属于已安装 Skill。

### [小林coding · 计算机基础与后端面试学习资料](https://xiaolincoding.com/)

- **用途：** 查阅计算机网络、操作系统、MySQL、Redis 等图解教程，理解核心原理、梳理知识体系，并参考后端技术面试题与面经。
- **何时使用：** 学习或复习计算机基础课程、遇到难理解的技术概念、整理学习笔记，或准备后端实习与校招面试时使用。
- **查阅方式：** 从首页进入对应的图解系列，按目录定位主题；也可使用搜索引擎输入 `site:xiaolincoding.com 关键词`，例如 `site:xiaolincoding.com TCP 三次握手`、`site:xiaolincoding.com MySQL 联合索引`、`site:xiaolincoding.com Redis 持久化`。
- **使用结果：** 根据问题筛选相关文章，整理原理解释、概念对照、示例与面试问答，并保留具体文章链接，便于回查。

已于 2026-10-23 通过首页搜索结果及站内导航核对主要内容。本链接为技术学习资料入口，不属于已安装 Skill。
