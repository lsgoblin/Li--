---
维护日期: 2026-12-25
cssclasses: [li-agent-cards]
---
# 从 read 参数到带行号的工具消息

> [!question] 跟住 `call_001`，从磁盘上的第九行走到第二次模型请求。

## 到达函数入口时，参数已经分成两组

```python
# 教学展开，展示一次调用最终用到的参数
await execute(
    path="pyproject.toml", offset=1, limit=15,   # 模型提出
    workspace_root="/Users/lsh/Li-Agent",       # 宿主绑定
    full_access=False, skill_catalog=catalog,
)
```

`path` 是相对路径。`offset` 从 1 开始计数，`limit` 表示最多选取多少行。省略两者时分别取 1 和 400。`execute` 用 `type(offset) is not int` 等检查排除布尔值，避免 Python 把 `True` 当作数字 1。

## 先确认可以打开这个文件

```mermaid
flowchart TD
    I["execute · 校验参数"] --> R["拼接 requested<br/>解析实际目标 target"]
    R --> P{"请求路径或目标受保护吗"}
    P -->|是| D["返回失败与原因"]
    P -->|否| W{"工作区策略允许吗"}
    W -->|允许| O["run_disk 调用 _read_text"]
    W -->|需其他授权| S{"技能目录授权有效吗"}
    S -->|否| D
    S -->|是| O
    O --> F["open_regular 打开文件"]
    F --> T["扫描、编号、拼成文本"]
```

[src/coding_agent/tools/filesystem/read.py](vscode://file/Users/lsh/Li-Agent/src/coding_agent/tools/filesystem/read.py:83) · execute 的路径检查和磁盘调用，省略开头的参数检查及末尾的异常转换

```python
requested = Path(workspace_root).resolve() / path
target = requested.resolve()
if protected(target) or protected(requested):
    return ToolResult(False, "受保护的文件路径。")
external = policy.check_path(requested, expected=target) is not Decision.ALLOW
target = skill_catalog.resolve_read(requested) if external and skill_catalog is not None else target
if external and (skill_catalog is None or target is None):
    return ToolResult(False, f"路径不在可访问的工作区或已授权技能目录内：{path}")
return await run_disk(
    _read_text, target, offset, limit,
    skill_catalog=skill_catalog if external else None, requested=requested,
)
```

`requested` 是用户给出的写法拼上工作区，`target` 是解析符号链接后指向的位置。路径看起来位于项目内，实际文件可能在项目外，因此两者都有检查价值。`src/coding_agent/core/file_access.py` 的 `open_regular` 打开普通文件。`src/coding_agent/core/disk.py` 的 `run_disk` 把同步读取交给线程。

## 只取十五行，为什么知道后面还有四十三行

[src/coding_agent/tools/filesystem/read.py](vscode://file/Users/lsh/Li-Agent/src/coding_agent/tools/filesystem/read.py:25) · _read_text 的扫描和返回，省略技能授权与复核、空文件及越界分支

```python
selected = []
total = 0
end = offset + limit - 1

with open_regular(target, text=True) as file:
    # …
    for total, line in enumerate(file, start=1):
        if "\x00" in line:
            return ToolResult(
                False, "文件包含二进制内容，无法按文本读取。"
            )

        if offset <= total <= end:
            text = line.rstrip("\r\n")
            selected.append(f"{total}: {text}")
# …
remaining = max(total - end, 0)
if remaining:
    selected.append(f"（后续还有 {remaining} 行未显示）")

return ToolResult(
    True,
    "\n".join(selected),
    meta={"total_lines": total},
)
```

窗口末尾由 `end = offset + limit - 1` 算出。程序逐行遍历，只有范围内的行才会进入 `selected`。仓库这份文件有 58 行，读到末尾时 `total=58`，所以能给出 `58 - 15 = 43`。这也解释了为什么选择窗口外出现空字节仍会导致失败。

```text
9: requires-python = ">=3.12"
…
15:     "typer>=0.12",
（后续还有 43 行未显示）
```

这是离线运行时的正文节选。把 `offset` 改为 9，`limit` 改为 1，则只选第九行，并提示后续还有 49 行。文件为空且从第一行开始时会返回成功提示，起点越过已有行数时返回失败。

## 最后一次转换发生在主循环

```mermaid
flowchart TB
    A["ToolResult<br/>ok、content、meta"] --> B["to_message<br/>成功取正文，失败补原因前缀"]
    C["原调用 call<br/>tool_call_id = call_001"] --> D["append_tool_result"]
    B --> D
    D --> E["state.messages 增加一条 tool"]
    E --> F["下一次 prepare_messages"]
```

[src/agent_core/loop.py](vscode://file/Users/lsh/Li-Agent/src/agent_core/loop.py:177) · run 内 append_tool_result 构造基本消息，省略图片和审批字段

```python
message: dict[str, Any] = {
    "role": "tool",
    "tool_call_id": call.tool_call_id,
    "content": result.to_message(),
}
```

`src/agent_core/tools.py` 中的 `ToolResult` 用 `ok` 标明成败，`content` 放带行号文本，`meta` 在本例保存 `total_lines=58`。`to_message()` 成功时取正文，失败时加上“工具执行失败：”。配对 ID 从原调用取出，文件读取函数无需了解模型使用哪种协议。

```json
{"role":"tool","tool_call_id":"call_001","content":"…\n9: requires-python = \">=3.12\"\n…"}
```

这是消息节选。追加后历史长度从 2 变为 3。再看 [[个人项目/li-agent/源码专题/上下文工程/历史如何变成发送视图|历史如何变成发送视图]] 中的第二次输入，模型终于可以引用这条证据。

> [!tip] 对照实际文件
> 在仓库根目录运行 `nl -ba pyproject.toml | head -15`，再运行 `.venv/bin/python -m pytest -q tests/coding_agent/test_read.py`。重点看 `test_read_returns_numbered_range` 与 `test_read_rejects_binary_or_non_utf8` 的预期。

---

返回 [[个人项目/li-agent/源码专题/整体架构与学习地图|整体架构与学习地图]]　·　上一篇 [[个人项目/li-agent/源码专题/工具调用/工具名称怎样绑定本地执行函数|工具名称怎样绑定本地执行函数]]　·　下一篇 [[个人项目/li-agent/源码专题/上下文工程/检查点与中断恢复|检查点与中断恢复]]

> [!info]- 源码核验与摘录约定
> 2026-12-25 核验，基于 `3288edc` 和当前工作区。另有未提交改动，涉及 `src/agent_core/tools.py`、`src/coding_agent/cli/main.py` 的文件头。带源码链接的片段保留原文，省略外围代码并调整缩进，片段内的 `# …` 表示跳过中间实现。图只画本节涉及的关系。示例沿用学习地图里的离线场景。
