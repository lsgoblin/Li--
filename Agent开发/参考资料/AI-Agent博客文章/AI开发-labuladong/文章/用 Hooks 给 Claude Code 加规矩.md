> 原文：[https://labuladong.online/zh/ai-coding/claude-code/hooks/](https://labuladong.online/zh/ai-coding/claude-code/hooks/)

# 用 Hooks 给 Claude Code 加规矩

> 一句话总结 Claude Code Hooks 允许你在 Claude Code 运行的每个关键时机（调用工具前后、提交 prompt、想结束对话等）触发你预先配好的脚本，从而实现对 Claude Code 行为的精细控制。 不过说实话，目前模型的指令遵从能力已经很强了，hooks 更多的是一种能力扩展，大部分时候没必要使用，所以大家了解一下这个功能即可。

[Claude Code 的常用技巧](https://labuladong.online/zh/ai-coding/claude-code/useful-tips/) 里讲过用 `CLAUDE.md` 告诉 Claude 你的项目约定，让它「记住」该怎么干活。但 `CLAUDE.md` 终究是软提醒，Claude 还是会忘，还是会跳过你交代过的步骤，还是会拍着胸脯说「已完成」，但其实代码根本没跑通。

这篇讲的 hooks 可以一定程度上解决这个问题。在 Claude 的每个关键节点（如调用工具前后、提交 prompt、想结束对话时）都会触发你预先配好的脚本，脚本的输出/返回值可以影响 Claude Code 的下一步行动。

说白了，hooks 把那些「指望 Claude 自觉」的约定，变成了系统层面的强制。

hooks 写在 `settings.json` 里，跟权限设置在同一个文件。主要有两个位置：

- **用户级**：`~/.claude/settings.json`，所有项目都生效，适合放跨项目通用的规则（比如拦危险命令）。
- **项目级**：项目根目录下的 `.claude/settings.json`，可以跟着项目走，团队共享。建议把跟具体项目相关的 hook（比如 git commit 规范等）放这里。

两个文件里的 hook 会同时生效，不会互相覆盖。

## 最小可用配置

先看一个完整最小例子，感受一下结构：

```
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "echo 'Claude 改了一个文件！' >&2"
          }
        ]
      }
    ]
  }
}
```

把这段加到 `~/.claude/settings.json`，重启 Claude Code，让它改个文件，你会在它的输出里看到这条消息。

注意结构是**两层嵌套**的 `hooks`：

- 外层 `hooks` 的 key 是事件名（比如 `PostToolUse`）。
- 内层是一个数组，每个元素是一组 `{ matcher, hooks }`。
- `matcher` 用来过滤工具名，匹配上才触发内层的 `hooks`。
- 每个具体 hook 都要写 `type` 字段，告诉 Claude Code 这条 hook 该怎么执行。

`type` 字段官方支持 [五种取值](https://code.claude.com/docs/en/hooks)：

- `command`：跑一条 shell 命令，用退出码或 stdout 控制后续行为，最常用
- `http`：把 hook 输入 POST 到一个 HTTP 端点
- `mcp_tool`：调用某个已连接的 MCP server 上的工具
- `prompt`：把判定条件交给一个 LLM 单轮评估，让它返回 JSON 决定放行还是拦截
- `agent`：起一个子 agent 来做验证

本文的例子全用 `command`，其他四种不展开。其中 `prompt` 类型比较特别，它不跑脚本而是让模型来判定条件，Claude Code 的 `/goal` 命令就是基于它实现的，原理可以看 [/goal 命令是怎么实现的](https://labuladong.online/zh/ai-coding/claude-code/goal-command/)。

同一个事件下可以配多个 hook，匹配上的会**并行执行**，不是串行短路。只要其中一个 hook 拦下动作，其他 hook 即便放行也救不回来，所以做安全拦截不用担心被别的 hook 绕过。

`matcher` 是带有通配符的字符串，主要用来匹配工具名，它的几种写法：

<table><thead><tr><th style="text-align: center;">matcher 值</th><th style="text-align: center;">含义</th></tr></thead><tbody><tr><td style="text-align: center;">省略 / <code>"*"</code> / <code>""</code></td><td style="text-align: center;">匹配所有</td></tr><tr><td style="text-align: center;"><code>"Bash"</code></td><td style="text-align: center;">精确匹配 Bash 工具</td></tr><tr><td style="text-align: center;"><code>"Edit|Write"</code></td><td style="text-align: center;">用 <code>|</code> 分隔的多个工具名</td></tr><tr><td style="text-align: center;"><code>"mcp__memory__.*"</code></td><td style="text-align: center;">含其他字符时按 JS 正则匹配</td></tr></tbody></table>

要按 Bash 子命令过滤（比如只在 `git commit` 时触发）的话，不能用 matcher，要用单独的 `if` 字段：

```
{
  "matcher": "Bash",
  "hooks": [
    {
      "type": "command",
      "if": "Bash(git commit *)",
      "command": "..."
    }
  ]
}
```

每次改完 `settings.json` 都需要重启 Claude Code 才生效。

后面例子里所有脚本我会统一放在 `.claude/hooks/` 目录下，但这只是约定，放别处也可以，配置里路径写对就行。

嫌手写 `settings.json` 麻烦其实可以偷懒。直接在 Claude Code 里跟 Claude 说「帮我加一个 PostToolUse hook，每次写完文件跑代码格式化工具」之类的话，让它调用内置的 `/update-config` skill 查询相关的配置方法，然后帮你改配置文件，写完还会自动校验格式。

## hook 脚本的输入输出

每次触发 hook 时，Claude Code 会通过 stdin 把一段 JSON 输入给你的脚本。脚本读这段 JSON，做完事情后用退出码（或者 stdout 输出 JSON）告诉 Claude Code 该怎么处理。

stdin 的 JSON 大概长这样：

```
{
  "session_id": "abc123",
  "cwd": "/Users/you/project",
  "hook_event_name": "PreToolUse",
  "tool_name": "Bash",
  "tool_input": { "command": "rm -rf /" }
}
```

工具事件附带 `tool_name` 和 `tool_input`；Write 的 `tool_input` 里是 `file_path` 和 `content`；Edit 是 `file_path`、`old_string`、`new_string`；UserPromptSubmit 则带一个 `prompt` 字段。

脚本的输出有两种方式，二选一即可：

**方式一：用退出码控制**

<table><thead><tr><th style="text-align: center;">退出码</th><th style="text-align: center;">含义</th></tr></thead><tbody><tr><td style="text-align: center;">0</td><td style="text-align: center;">放行</td></tr><tr><td style="text-align: center;">2</td><td style="text-align: center;">block，stderr 内容反馈给 Claude</td></tr><tr><td style="text-align: center;">其他非零（含 1）</td><td style="text-align: center;">不 block，只是写到日志里供你事后排查</td></tr></tbody></table>

**这里是最常见的误区**：很多人以为 `exit 1` 能 block，但其实**只有 `exit 2` 能拦住动作**。`exit 1` 会被当成 hook 自身报错，但动作照样执行。

如果你的 hook 是要强制策略，必须 `sys.exit(2)`。官方文档在 [Hooks Reference](https://code.claude.com/docs/en/hooks) 的 exit code 一节里也特别提示过这点。

**方式二：`exit 0` + stdout 输出 JSON**

适合需要更复杂控制的场景，比如往 Claude 上下文里注入内容、改写工具输入。后面例 4 会用到。

注意两种方式互斥：`exit 2` 时任何 stdout 都被忽略，所以 JSON 输出必须配 `exit 0`。

## 几个常用事件

事件类型有 20 多个，但你 90% 的需求集中在这 5 个：

<table><thead><tr><th style="text-align: center;">事件</th><th style="text-align: center;">触发时机</th><th style="text-align: center;">能 block 吗</th></tr></thead><tbody><tr><td style="text-align: center;"><code>PreToolUse</code></td><td style="text-align: center;">Claude 调用任何工具之前</td><td style="text-align: center;">能</td></tr><tr><td style="text-align: center;"><code>PostToolUse</code></td><td style="text-align: center;">工具执行成功之后</td><td style="text-align: center;">不能</td></tr><tr><td style="text-align: center;"><code>UserPromptSubmit</code></td><td style="text-align: center;">你提交 prompt 之后、Claude 处理之前</td><td style="text-align: center;">能</td></tr><tr><td style="text-align: center;"><code>Stop</code></td><td style="text-align: center;">Claude 响应完想停下来时</td><td style="text-align: center;">能</td></tr><tr><td style="text-align: center;"><code>SessionStart</code></td><td style="text-align: center;">会话开始或恢复时</td><td style="text-align: center;">不能</td></tr></tbody></table>

下面五个例子覆盖这五个事件，每个都解决一个具体痛点。

例子里的 Python 脚本只用标准库，不需要装任何包。脚本路径都放在项目根目录的 `.claude/hooks/` 下，跟 `settings.json` 放一起方便管理。

### 例 1：拦危险 Bash 命令

**痛点**：Claude 偶尔会跑 `rm -rf` 这类危险命令。虽然每次都会弹权限确认，但你点多了容易手滑放行。

可以这样配置 Hooks：

`.claude/settings.json`：

```
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "python3 \"$CLAUDE_PROJECT_DIR\"/.claude/hooks/block_dangerous.py"
          }
        ]
      }
    ]
  }
}
```

`.claude/hooks/block_dangerous.py`：

```
import json
import re
import sys

# 从 stdin 读 hook 输入
data = json.load(sys.stdin)
command = data.get("tool_input", {}).get("command", "")

# 危险命令黑名单（按需扩展）
DANGEROUS_PATTERNS = [
    r"rm\s+-rf?\s+(/|~|\$HOME)",   # 删根目录或家目录
    r"git\s+push\s.*--force",      # 强制推送
    r"DROP\s+TABLE",               # 删表
    r":\(\)\s*\{.*\}\s*;\s*:",     # fork 炸弹
]

for pattern in DANGEROUS_PATTERNS:
    if re.search(pattern, command, re.IGNORECASE):
        # exit 2 + stderr 反馈给 Claude
        print(f"该命令被 hook 拦截，匹配模式：{pattern}", file=sys.stderr)
        sys.exit(2)

# 放行
sys.exit(0)
```

**为什么有效**：这个 hook 在 Bash 工具被调用前就拦下来了，比[Claude Code 的常用技巧](https://labuladong.online/zh/ai-coding/claude-code/useful-tips/)里讲的权限确认更早一步，即便你启动时加了 `--dangerously-skip-permissions` 跳过所有授权，hook 照样能拦下。Claude 收到 stderr 反馈后会知道这条路走不通，自动换思路。

环境变量 `$CLAUDE_PROJECT_DIR` 是 Claude Code 自动注入的项目根目录，比写绝对路径更可移植。

### 例 2：commit 前强制跑 typecheck

**痛点**：Claude 写完代码就想 `git commit`，CI 跑起来才发现类型错误，来回浪费时间。

可以这样配置 Hooks：

`.claude/settings.json`：

```
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "if": "Bash(git commit *)",
            "command": "python3 \"$CLAUDE_PROJECT_DIR\"/.claude/hooks/precommit_check.py"
          }
        ]
      }
    ]
  }
}
```

`.claude/hooks/precommit_check.py`：

```
import subprocess
import sys

def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True, shell=True)

# 跑 typecheck
r = run("npm run typecheck")
if r.returncode != 0:
    # 把 typecheck 的最后几行错误信息丢给 Claude
    tail = r.stdout[-800:] + r.stderr[-800:]
    print(f"typecheck 失败，commit 已拦截。先把这些错误修好：\n{tail}",
          file=sys.stderr)
    sys.exit(2)

# 跑测试
r = run("npm run test:run")
if r.returncode != 0:
    tail = r.stdout[-800:] + r.stderr[-800:]
    print(f"测试失败，commit 已拦截：\n{tail}", file=sys.stderr)
    sys.exit(2)

sys.exit(0)
```

**为什么有效**：`if: "Bash(git commit *)"` 让这个 hook 只在 `git commit` 时触发，别的 Bash 命令不影响。typecheck 或测试挂了就 `sys.exit(2)` 把 commit 拦下，stderr 里贴上具体错误，Claude 直接拿着错误去修。

顺便提一下 `if` 字段的一个细节：它会把 Bash 命令拆成多个子命令再匹配。比如 `npm test && git commit -m "fix"`，里面的 `git commit` 子命令也会被匹配上，不会被复合命令骗过去。

### 例 3：写完代码自动 format

**痛点**：Claude 写代码不太管项目的 prettier/black 规范，commit 之前总要手动跑一遍 format，多出一次提交。

可以这样配置 Hooks：

`.claude/settings.json`：

```
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "python3 \"$CLAUDE_PROJECT_DIR\"/.claude/hooks/auto_format.py"
          }
        ]
      }
    ]
  }
}
```

`.claude/hooks/auto_format.py`：

```
import json
import shlex
import subprocess
import sys

data = json.load(sys.stdin)
file_path = data.get("tool_input", {}).get("file_path", "")

# 按文件后缀决定用什么 formatter
formatters = {
    (".js", ".jsx", ".ts", ".tsx", ".css", ".json", ".md"): "npx prettier --write",
    (".py",): "black",
}

for exts, cmd in formatters.items():
    if file_path.endswith(exts):
        # shlex.quote 给文件名加上必要的引号，防止路径里含空格或特殊字符
        subprocess.run(f"{cmd} {shlex.quote(file_path)}", shell=True)
        break

# PostToolUse 不需要 block，跑完就退出
sys.exit(0)
```

**为什么有效**：每次 Claude 通过 Write 或 Edit 改完文件，hook 就拿到 `file_path` 直接跑对应的 formatter。Claude 全程无感，下次它再读这个文件时，看到的就已经是格式化好的版本了。

`PostToolUse` 是不能 block 的（动作已经发生了），所以这里 `exit 0` 就行，不用纠结退出码。

### 例 4：自动注入当前 git 状态

**痛点**：静态的项目约定写 `CLAUDE.md` 就够了。但**动态信息**比如「现在在哪个分支」「工作区有哪些未提交的改动」等，CLAUDE.md 帮不上忙，每次都得自己手动告诉 Claude。

可以这样配置 Hooks：

`.claude/settings.json`：

```
{
  "hooks": {
    "UserPromptSubmit": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "python3 \"$CLAUDE_PROJECT_DIR\"/.claude/hooks/inject_git_state.py"
          }
        ]
      }
    ]
  }
}
```

`.claude/hooks/inject_git_state.py`：

```
import json
import subprocess
import sys

def run(cmd):
    result = subprocess.run(cmd, capture_output=True, text=True, shell=True)
    return result.stdout.strip()

branch = run("git branch --show-current")
status = run("git status --short") or "(working tree clean)"

# 注意写成陈述句，不要写成给 Claude 的命令。
# 否则会被识别成 prompt-injection，被弹回给用户而不是注入上下文。
context = f"""Current git branch: {branch}

Modified files in working tree:
{status}
"""

# 输出 JSON（必须 exit 0）
output = {
    "hookSpecificOutput": {
        "hookEventName": "UserPromptSubmit",
        "additionalContext": context,
    }
}
print(json.dumps(output))
sys.exit(0)
```

这是这篇里唯一一个用 JSON 输出的例子。前面四个例子要么放行（exit 0）要么拦截（exit 2），用退出码就够了。

但「往 Claude 上下文里塞内容」这个动作没法用退出码表达，得通过 stdout 输出一段 JSON，里面 `additionalContext` 字段的内容会被拼进 Claude 这一轮的上下文。`hookSpecificOutput`、`hookEventName` 是固定写法，照抄即可。

**为什么有效**：这个 hook 跟 `CLAUDE.md` 不冲突。`CLAUDE.md` 是会话开始时一次性加载的**静态约定**，hook 注入的是每次提问当下的**动态快照**，比如分支变了、工作区脏了、刚 stash 了什么，Claude 立刻就知道。

除了 git 状态，常见的动态注入还有：当前 PR 的描述（用 `gh pr view`）、最近一次 CI 跑挂在哪一步、相关 issue 的最新评论。哪些信息「每次都得手动复述」，就最值得用这个 hook 自动塞进去。

注入的内容写成**陈述句**很重要。`Current branch is feat/oauth` 是事实陈述，`Always check the branch first` 是给 Claude 下命令。

Claude Code 会检查注入内容是不是在偷塞指令操控模型（这种攻击叫 prompt injection），命令式的句子会被识别为可疑而原样弹给你看，反而起不到注入效果。

### 例 5：想「收工」前强制验证完工

**痛点**：Claude 说「已实现」就停下来，但可能有问题，比如 dev server 起不来、有 TODO 没处理、改动还没提交等。

可以这样配置 Hooks：

`.claude/settings.json`：

```
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "python3 \"$CLAUDE_PROJECT_DIR\"/.claude/hooks/verify_done.py"
          }
        ]
      }
    ]
  }
}
```

`.claude/hooks/verify_done.py`：

```
import subprocess
import sys

def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True, shell=True)

# 1. typecheck 必须通过
r = run("npm run typecheck")
if r.returncode != 0:
    print(f"还没改好：typecheck 没过：\n{r.stdout[-500:]}", file=sys.stderr)
    sys.exit(2)

# 2. 测试必须通过
r = run("npm run test:run")
if r.returncode != 0:
    print(f"还没改好：测试没过：\n{r.stdout[-500:]}", file=sys.stderr)
    sys.exit(2)

# 3. 改动里不能留 TODO/FIXME
r = run("git diff")
if "TODO" in r.stdout or "FIXME" in r.stdout:
    print("改动里还留着 TODO/FIXME，先处理掉再收工", file=sys.stderr)
    sys.exit(2)

sys.exit(0)
```

**为什么有效**：这是 Claude Code 流程里的最后一道关。当 Claude 觉得自己干完了想结束响应时，Stop hook 触发，跑你定的全套校验。任何一项不过就 `exit 2`，Claude 收到 stderr 反馈后被迫继续干活，直到所有检查都通过才能真的停下来。

这一个 hook 解决的是最大的痛点：**Claude 假装完成**。配上之后你会发现 Claude 自己变「诚实」了，因为它糊弄不过去。

但是注意你的校验脚本必须能「自愈」：错误信息要写清楚，确保 Claude 能照着改。

如果是那种 Claude 改不了的问题（比如外部服务挂了），它会一直被 block 住。这种情况只能把 `settings.json` 里这条 Stop hook 暂时注释掉再重启 Claude Code 才能恢复。

## 最后总结

使用 Hooks 的几个注意事项：

1. **`exit 2` 才 block，`exit 1` 不 block**：这点前面说过，再强调一次。Python 里写 `sys.exit(2)`，bash 里写 `exit 2`。`raise SystemExit(1)` 之类的都不行。
2. **matcher 是字符串，不是对象**：网上不少文章把 matcher 写成 `{ "toolName": "Bash", "pattern": "git commit" }`，那是错的。matcher 只能匹配工具名，按 Bash 子命令过滤要用 `if` 字段。
3. **注入上下文用陈述句，不用命令式**：`This repo uses bun test`、`The current branch is feat/oauth` 这种事实陈述会被正常注入；但 `Always run tests`、`Deny all destructive commands` 这种命令式句子可能会触发 Claude Code 的 prompt-injection 防御，它可能会拒绝执行。
4. **路径用 `$CLAUDE_PROJECT_DIR`，别写死绝对路径**：这个变量是 Claude Code 自动注入的项目根目录，团队成员每个人路径不一样，写死的话在别人的机器上就跑不了。
5. **shell 启动脚本别往 stdout 输出无关文本**：hook 是过 shell 跑的，zshrc/bashrc 如果 `echo` 一些欢迎消息或调试日志，会把 hook 要解析的 JSON 输出污染掉。改成 `>&2` 或者别 echo 就行。

最后提醒一下，本文虽然介绍了 Hooks 的用法并给了一些示例，但一般我们不会一次性配太多，而是根据实际情况来。

因为每加一个 hook 都会增加点延迟（单个 hook 默认最多 60 秒超时），多了之后可能感觉卡顿。而且 hook 自己也可能出错，调试起来比 Claude 直接报错更难定位。

**大部分情况下你可能完全不需要自定义 Hooks**，实在有痛点可以先配 1 到 2 个自定义脚本 Hooks，用一周看看效果。

早期的 Claude 模型容易忽略 CLAUDE.md 的约定，所以我配了示例 5（Stop 强制验证）和例 2（commit 前 typecheck）来确保代码的正确性。

但随着模型越来越强，我感觉这种基本的验证不太必要了，所以目前大部分情况下并没有单独配自定义 Hooks。
