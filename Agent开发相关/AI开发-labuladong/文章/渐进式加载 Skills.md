> 原文：[https://labuladong.online/zh/ai-coding/coding-agent/skill/](https://labuladong.online/zh/ai-coding/coding-agent/skill/)

# 渐进式加载 Skills

在 [用 Skills 定制你的 AI 工作流](https://labuladong.online/zh/ai-coding/claude-code/skills/) 里，我们讲了怎么把重复工作流写成 `SKILL.md`，让 Claude Code 在需要时调用。

Skill **渐进式加载机制**主要解决的问题是：

假设你装了几十个 Skill 工作流，难道要把几十份 `SKILL.md` 的内容全部塞进上下文吗？这样虽然简单，但大部分指令和当前任务无关，只会白白占用上下文。

实际上，模型首先得到的是一份轻量目录，需要某个 Skill 时再读取完整说明书，说明书引用的资料和脚本则继续按需使用。

这一篇就把 Skill 的渐进式加载机制加进我们的 My Claude Code。

## 先跑起来看看

完整项目如下，下载到本地可以直接运行：

[交互演示请在原站打开](https://labuladong.online/zh/ai-coding/coding-agent/skill/)

这次准备了一个项目级 `reviewing-code` Skill：

```
.my-claude-code/skills/reviewing-code/
├── SKILL.md
└── references/
    └── database.md
```

的 frontmatter 负责告诉 Agent 这个 Skill 是做什么的，正文才是完整的代码审查流程：

```
---
name: reviewing-code
description: 审查代码改动中的正确性、回归风险和测试缺口。用户要求 code review 或合并前检查时使用。
---

# 代码审查

先阅读真实 diff 和附近的调用链，再给出结论。

1. 找出行为变化，以及能触发这些变化的输入。
2. 检查错误路径、边界条件，以及现有调用方的兼容性。
3. 确认测试既覆盖预期行为，也覆盖最可能发生的回归。
```

它还引用了一份数据库改动检查清单，但只有代码涉及数据库 schema 或数据迁移时才需要读取。普通代码审查用不到它。

配好 [DeepSeek API Key](https://labuladong.online/zh/ai-coding/basics/api-and-apikey/)，在项目目录下启动 Agent：

```
API_KEY="你的 DeepSeek API Key" python main.py
```

启动时会显示发现的 Skill：

```
发现 1 个 skill：reviewing-code
```

现在直接让它总结代码审查流程，看看模型如何根据任务选择并加载 `reviewing-code`：

用户只描述任务，不需要指定 Skill。模型根据能力目录中的 `description` 判断任务与哪个 Skill 匹配，再调用 `load_skill` 读取完整指令。接下来看看这次工具调用是如何把完整说明书送进上下文的。

## Skill 的渐进式加载机制

[Agent Skills 官方文档](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)把 Skill 的内容分成三层，核心思路可以概括成下面这张表：

<table><thead><tr><th style="text-align: center;">层级</th><th style="text-align: center;">进入上下文的内容</th><th style="text-align: center;">加载时机</th></tr></thead><tbody><tr><td style="text-align: center;">第一层</td><td style="text-align: center;"><code>name</code> 和 <code>description</code></td><td style="text-align: center;">Agent 发起模型请求时</td></tr><tr><td style="text-align: center;">第二层</td><td style="text-align: center;">完整 <code>SKILL.md</code> 正文</td><td style="text-align: center;">模型选择这个 Skill 后</td></tr><tr><td style="text-align: center;">第三层</td><td style="text-align: center;">读取后的参考资料、脚本运行输出</td><td style="text-align: center;">执行步骤真正需要时</td></tr></tbody></table>

第一层相当于一份能力目录，默认注入到每个请求的上下文中，这样模型知道有一个叫 `reviewing-code` 的 Skill，也知道它适合代码审查，但还没看到里面的审查步骤。

用户提出代码审查任务后，模型根据 `description` 判断这个 Skill 与任务相关，于是调用 `load_skill` 工具返回 Skill 的完整正文，这就是第二层。

正文里虽然提到了 `references/database.md`，但如果当前任务不涉及数据库，模型不会主动读取它，所以第三层仍然留在磁盘上。[Agent Skills 开放规范](https://agentskills.io/specification)也建议把长参考资料和可执行脚本放进独立目录按需取用，这样可以节省 token。

## 让 Agent 发现 Skills

Skill 的发现和加载都放在新增的 `skills.py` 中。目录名统一使用 `.my-claude-code`，通过所在位置区分作用域：

<table><thead><tr><th style="text-align: center;">作用域</th><th style="text-align: center;">目录</th><th style="text-align: center;">适用范围</th></tr></thead><tbody><tr><td style="text-align: center;">个人级</td><td style="text-align: center;"><code>~/.my-claude-code/skills/</code></td><td style="text-align: center;">当前用户的所有项目</td></tr><tr><td style="text-align: center;">项目级</td><td style="text-align: center;"><code>&lt;当前工作目录&gt;/.my-claude-code/skills/</code></td><td style="text-align: center;">当前项目</td></tr></tbody></table>

同名 Skill 以项目级为准，这样可以为某个项目调整个人常用的工作流。

每个 Skill 都是一个独立目录，入口文件固定叫 `SKILL.md`：

```
<skills-root>/
└── <skill-name>/
    ├── SKILL.md
    ├── references/
    └── scripts/
```

发现阶段只需要 `name` 和 `description`。 逐行读取文件，碰到 frontmatter 结尾就立即返回，不会继续读取正文：

```
def _read_frontmatter(path: Path) -> dict[str, str]:
    try:
        with open(path, encoding="utf-8") as f:
            if f.readline().strip() != "---":
                return {}
            fields: dict[str, str] = {}
            for _ in range(FRONTMATTER_MAX_LINES):
                line = f.readline()
                if not line:
                    return {}
                # 遇到第二个分隔符就结束，后面的正文不参与发现
                if line.strip() == "---":
                    return fields
                key, sep, value = line.partition(":")
                if sep:
                    fields[key.strip()] = _decode_scalar(value)
    except (OSError, UnicodeError):
        return {}
    return {}
```

扫描两个目录，把合法的元数据整理成 `SkillInfo` 列表。正文没有保存在 `SkillInfo` 里，发现结束后，内存中仍然只有名称、描述和文件路径：

```
# 发现阶段只保存元数据和路径，正文留到命中任务后再读
@dataclass(frozen=True)
class SkillInfo:
    name: str
    description: str
    path: Path
    source: str
```

接着， 把它们转换成模型能理解的能力目录：

```
def format_skill_listing(skills: list[SkillInfo]) -> str:
    if not skills:
        return ""
    lines = ["可用 skills（这里只包含名称和描述）："]
    lines.extend(f"- {skill.name}: {skill.description}" for skill in skills)
    # 清单同时说明何时调用加载工具，用户只需描述任务
    lines.extend([
        "",
        "当某个 skill 匹配用户任务时，继续处理前先调用 load_skill 读取它；不要加载无关 skill。",
    ])
    return "\n".join(lines)
```

假设当前只有 `reviewing-code`，最终交给模型的是下面这几行：

```
可用 skills（这里只包含名称和描述）：
- reviewing-code: 审查代码改动中的正确性、回归风险和测试缺口。用户要求 code review 或合并前检查时使用。

当某个 skill 匹配用户任务时，继续处理前先调用 load_skill 读取它；不要加载无关 skill。
```

`description` 在这里承担的是路由规则。它既要说明 Skill 能做什么，也要写清楚什么任务应该使用，否则模型只知道有这项能力，却不知道什么时候该选它。

这份轻量目录通过  动态加入 Agent instructions：

```
skill_listing = skills.format_skill_listing(skills.discover_skills())
if skill_listing:
    parts.append("")
    parts.append(skill_listing)
```

`project_context` 会在每次模型请求前重新执行，所以清单始终反映当前目录可用的 Skills。到这里，模型已经能够选择 Skill，但完整 `SKILL.md` 仍然没有进入上下文。

## 实现 load_skill 工具

第二层加载由  完成。它根据名字找到对应的 `SkillInfo`，这时才读取整个文件并去掉 frontmatter：

```
def read_skill(
    name: str,
    cwd: Path | None = None,
    user_skills_dir: Path | None = None,
) -> str:
    # 按当前目录重新查找，沿用发现阶段的同名覆盖规则
    skills = {skill.name: skill for skill in discover_skills(cwd, user_skills_dir)}
    skill = skills.get(name.strip())
    if skill is None:
        available = ", ".join(skills) or "(none)"
        raise ModelRetry(f"未知 skill：{name}。可用 skills：{available}")

    body = _read_body(skill.path)
    # 附上根目录，模型才能解析正文中参考资料和脚本的相对路径
    return (
        f"skill {skill.name} 的根目录：{skill.path.parent}\n\n"
        f"{body}"
    )
```

工具结果除了正文，还会返回 Skill 根目录。SKILL.md 可以用相对路径引用参考资料或脚本，模型可以按需从这个目录继续读取资料或执行脚本。

最后包一层 ，pydantic-ai 会根据函数签名和 docstring 自动生成工具定义：

```
def load_skill(name: str) -> str:
    """
    当可用 skill 的描述匹配当前任务后，读取它的完整指令。

    Args:
        name: 可用 skills 清单里的准确名称
    """
    return read_skill(name)
```

把它加入 ，模型就能发起调用。`load_skill` 只读取说明文件，没有外部副作用，因此权限模块也把它当作只读工具自动放行。

现在整个调用链就连起来了：

- 模型的上下文始终包含 skill 的 name + description
- 模型返回 load_skill 工具加载 skill
- 完整 SKILL.md 的内容追加到上下文
- 模型按需决定是否需要加载更多资源或使用相关工具脚本

`load_skill` 和 `read_file` 类似，只是一个普通的读取文件的工具，工具结果自然会被带进下一次模型请求。

## 总结

这一篇给 Agent 增加了 Skill 发现和 `load_skill` 工具，但真正重要的是它们之间的加载边界。

Agent 发起请求时只携带 `name + description`，用很小的上下文成本获得 Skill 路由能力；模型选中某个 Skill 后，`load_skill` 才把完整 `SKILL.md` 追加到对话；参考资料继续按需读取，脚本继续按需运行，没有被使用的文件不会加载到上下文中消耗 token。

这样一来，新增 Skill 不再需要给上下文塞进一份完整说明书，Agent 可以以很小的上下文占用知道很多工作流，但每次只加载当前任务真正用得上的那一份。
