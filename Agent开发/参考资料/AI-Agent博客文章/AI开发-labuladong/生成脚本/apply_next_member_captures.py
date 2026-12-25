"""Archive and apply authenticated Agent article captures in five-page batches."""

from __future__ import annotations

import json
import re
import sys

from bs4 import BeautifulSoup

from apply_member_captures import blocks, local_html, prepare_body
from sync_source_catalog import ARCHIVE, ROOT, archive_nav, page_html, safe_name, source_path
from update_learning_catalog import GROUPS


CAPTURE_DIR = ARCHIVE / "_capture"
BATCHES = {
    "2": (
        "后五篇学习页",
        [
            ("06-agent-sdk-comparison", "其他主流 Agent SDK 对比", "https://labuladong.online/zh/ai-coding/basics/agent-sdk-comparison/"),
            ("07-agent-observability", "给 Agent 加上可观测性", "https://labuladong.online/zh/ai-coding/basics/agent-observability/"),
            ("08-streaming-response", "详解 LLM API 的流式响应模式", "https://labuladong.online/zh/ai-coding/basics/streaming-response/"),
            ("09-workflow-vs-agent", "Workflow vs Agent", "https://labuladong.online/zh/ai-coding/basics/workflow-vs-agent/"),
            ("10-mcp-tool", "动手开发 MCP 工具", "https://labuladong.online/zh/ai-coding/basics/mcp-tool/"),
        ],
    ),
    "3": (
        "第三批五篇学习页",
        [
            ("11-mcp-protocol", "拆解 MCP 通信协议", "https://labuladong.online/zh/ai-coding/basics/mcp-protocol/"),
            ("12-http-analyzer", "Claude Code 抓包分析工具", "https://labuladong.online/zh/ai-coding/claude-code/http-analyzer/"),
            ("13-hi-request", "给 Claude Code 发一句 Hi 会发生什么", "https://labuladong.online/zh/ai-coding/claude-code/hi-request/"),
            ("14-system-prompt", "System Prompt 应该怎么写", "https://labuladong.online/zh/ai-coding/claude-code/system-prompt/"),
            ("15-context-compaction", "如何实现上下文压缩", "https://labuladong.online/zh/ai-coding/claude-code/context-compaction/"),
        ],
    ),
    "4": (
        "第四批五篇学习页",
        [
            ("16-claude-auto-memory", "Claude Code 自动记忆系统", "https://labuladong.online/zh/ai-coding/claude-code/auto-memory/"),
            ("17-codex-auto-memory", "Codex 自动记忆系统", "https://labuladong.online/zh/ai-coding/codex/auto-memory/"),
            ("18-mem0-memory", "mem0 记忆库的实现思路", "https://labuladong.online/zh/ai-coding/basics/mem0-memory/"),
            ("19-zep-memory", "Zep 记忆系统的实现思路", "https://labuladong.online/zh/ai-coding/basics/zep-memory/"),
            ("20-permission-check", "权限检查是怎么实现的", "https://labuladong.online/zh/ai-coding/claude-code/permission-check/"),
        ],
    ),
    "5": (
        "第五批五篇学习页",
        [
            ("21-plan-mode", "Plan Mode 是怎么实现的", "https://labuladong.online/zh/ai-coding/claude-code/plan-mode/"),
            ("22-file-read-write", "文件读写是怎么实现的", "https://labuladong.online/zh/ai-coding/claude-code/file-read-write/"),
            ("23-harness-engineering", "Harness Engineering 是什么", "https://labuladong.online/zh/ai-coding/basics/harness-engineering/"),
            ("24-coding-agent-cli", "Coding Agent 的命令系统", "https://labuladong.online/zh/ai-coding/coding-agent/cli/"),
            ("25-realtime-output", "Agent 循环的逐步输出", "https://labuladong.online/zh/ai-coding/coding-agent/realtime-output/"),
        ],
    ),
    "6": (
        "第六批五篇学习页",
        [
            ("26-error-handling", "Agent 的错误处理与重试", "https://labuladong.online/zh/ai-coding/coding-agent/error-handling/"),
            ("27-resume", "持久化聊天记录", "https://labuladong.online/zh/ai-coding/coding-agent/resume/"),
            ("28-permission", "工具调用的权限检查", "https://labuladong.online/zh/ai-coding/coding-agent/permission/"),
            ("29-auto-mode", "auto 模式自动进行权限审批", "https://labuladong.online/zh/ai-coding/coding-agent/auto-mode/"),
            ("30-file-edit", "可靠的文件编辑工具", "https://labuladong.online/zh/ai-coding/coding-agent/file-edit/"),
        ],
    ),
    "7": (
        "第七批五篇学习页",
        [
            ("31-file-mention", "用 @ 引用文件", "https://labuladong.online/zh/ai-coding/coding-agent/file-mention/"),
            ("32-context-injection", "更灵活的上下文注入机制", "https://labuladong.online/zh/ai-coding/coding-agent/context-injection/"),
            ("33-ask-user-question", "让 Agent 主动向你提问", "https://labuladong.online/zh/ai-coding/coding-agent/ask-user-question/"),
            ("34-task-management", "让 Agent 跟踪多步任务", "https://labuladong.online/zh/ai-coding/coding-agent/task-management/"),
            ("35-memory", "给 Agent 加上长期记忆", "https://labuladong.online/zh/ai-coding/coding-agent/memory/"),
        ],
    ),
    "8": (
        "第八批五篇学习页",
        [
            ("36-rewind", "支持 rewind 回退对话和代码", "https://labuladong.online/zh/ai-coding/coding-agent/rewind/"),
            ("37-compact", "支持 compact 压缩上下文", "https://labuladong.online/zh/ai-coding/coding-agent/compact/"),
            ("38-mcp", "给 Agent 注册 MCP server", "https://labuladong.online/zh/ai-coding/coding-agent/mcp/"),
            ("39-background", "让 Agent 在后台运行命令", "https://labuladong.online/zh/ai-coding/coding-agent/background/"),
            ("40-subagent", "实现 Sub Agent 机制", "https://labuladong.online/zh/ai-coding/coding-agent/subagent/"),
        ],
    ),
    "9": (
        "第九批三篇学习页",
        [
            ("41-monitor", "让 Agent 监听外部事件", "https://labuladong.online/zh/ai-coding/coding-agent/monitor/"),
            ("42-image", "支持图片输入", "https://labuladong.online/zh/ai-coding/coding-agent/image/"),
            ("43-skill", "渐进式加载 Skills", "https://labuladong.online/zh/ai-coding/coding-agent/skill/"),
        ],
    ),
    "10": (
        "剩余 20 篇正文",
        [
            ("01-hooks", "用 Hooks 给 Claude Code 加规矩", "https://labuladong.online/zh/ai-coding/claude-code/hooks/"),
            ("member-02-goal-command", "/goal 命令：给 Agent 设定目标", "https://labuladong.online/zh/ai-coding/claude-code/goal-command/"),
            ("member-03-sub-agent", "Sub Agent：上下文管理的艺术", "https://labuladong.online/zh/ai-coding/basics/sub-agent/"),
            ("member-04-fork-agent", "Fork Agent：共享上下文的艺术", "https://labuladong.online/zh/ai-coding/basics/fork-agent/"),
            ("member-05-skills", "用 Skills 定制你的 AI 工作流", "https://labuladong.online/zh/ai-coding/claude-code/skills/"),
            ("member-06-inference-process", "动手跑通 LLM 推理的全流程", "https://labuladong.online/zh/ai-coding/llm/inference-process/"),
            ("member-07-lora-fine-tuning", "动手用 LoRA 微调模型", "https://labuladong.online/zh/ai-coding/llm/lora-fine-tuning/"),
            ("member-08-ml-least-squares", "最小二乘法", "https://labuladong.online/zh/ai-coding/machine-learning/ml-least-squares/"),
            ("member-09-ml-gradient-descent", "梯度下降", "https://labuladong.online/zh/ai-coding/machine-learning/ml-gradient-descent/"),
            ("member-10-ml-local-global-optima", "局部最优与全局最优", "https://labuladong.online/zh/ai-coding/machine-learning/ml-local-global-optima/"),
            ("member-11-ml-overfitting", "过拟合与泛化", "https://labuladong.online/zh/ai-coding/machine-learning/ml-overfitting/"),
            ("member-12-ml-logistic-regression", "二分类问题：逻辑回归", "https://labuladong.online/zh/ai-coding/machine-learning/ml-logistic-regression/"),
            ("member-13-ml-logistic-regression-doodles", "实战：逻辑回归识别涂鸦", "https://labuladong.online/zh/ai-coding/machine-learning/ml-logistic-regression-doodles/"),
            ("member-14-ml-classification-metrics", "分类模型的评估", "https://labuladong.online/zh/ai-coding/machine-learning/ml-classification-metrics/"),
            ("member-15-ml-softmax", "多分类问题：Softmax 回归", "https://labuladong.online/zh/ai-coding/machine-learning/ml-softmax/"),
            ("member-16-ml-knn", "K 近邻算法", "https://labuladong.online/zh/ai-coding/machine-learning/ml-knn/"),
            ("member-17-ml-knn-digits", "实战：KNN 识别手写数字", "https://labuladong.online/zh/ai-coding/machine-learning/ml-knn-digits/"),
            ("member-18-ml-kmeans", "K-Means 聚类", "https://labuladong.online/zh/ai-coding/machine-learning/ml-kmeans/"),
            ("member-19-ml-kmeans-color-quantization", "实战：K-Means 颜色量化", "https://labuladong.online/zh/ai-coding/machine-learning/ml-kmeans-color-quantization/"),
            ("member-20-ml-simulated-annealing", "模拟退火算法", "https://labuladong.online/zh/ai-coding/machine-learning/ml-simulated-annealing/"),
        ],
    ),
}

PAGE_TITLE_ALIASES = {
    "工具调用的权限检查": "对工具调用进行权限审批",
    "动手跑通 LLM 推理的全流程": "大模型推理流程详解：从加载模型权重到生成回答",
    "动手用 LoRA 微调模型": "LoRA 微调实战教程：用 PEFT 微调 Qwen3 并评测 Adapter 效果",
}


def article_group(title: str) -> str:
    matches = [group["title"] for group in GROUPS for item in group["articles"] if item["title"] == title]
    if len(matches) != 1:
        raise ValueError(f"原站目录中找不到唯一分类：{title}")
    return matches[0]


def main() -> None:
    batch = sys.argv[1] if len(sys.argv) > 1 else "3"
    if batch not in BATCHES:
        raise SystemExit("批次必须是 2 至 10")
    _, articles = BATCHES[batch]
    if "--refresh" in sys.argv[2:]:
        for _, title, url in articles:
            archive_file = source_path(article_group(title), title)
            source = archive_file.read_text(encoding="utf-8")
            body = BeautifulSoup(source, "html.parser").select_one("main .algo-content")
            if body is None:
                raise ValueError(f"原文正文缺失：{title}")
            md = f"> 原文：[{url}]({url})\n\n" + "\n\n".join(blocks(body)) + "\n"
            md = md.replace("](../资源/", "](../原文/资源/")
            (ROOT / "文章" / f"{safe_name(title)}.md").write_text(md, encoding="utf-8")
            (ROOT / "文章" / f"{safe_name(title)}.html").write_text(local_html(title, url, source), encoding="utf-8")
            print(f"已刷新：{title}")
        return
    captures = []
    for capture_name, title, url in articles:
        path = CAPTURE_DIR / f"{capture_name}.json"
        capture = json.loads(path.read_text(encoding="utf-8"))
        if capture["url"] != url:
            raise ValueError(f"浏览器地址不符：{capture_name}")
        page_title = PAGE_TITLE_ALIASES.get(title, title)
        body_heading = BeautifulSoup(capture["html"], "html.parser").select_one("h1")
        if page_title not in capture["title"] and (body_heading is None or not body_heading.get_text(" ", strip=True)):
            raise ValueError(f"浏览器标题不符：{capture_name}")
        body = prepare_body(capture["html"], url)
        captures.append((path, title, url, body, len(capture["text"])))

    for path, title, url, body, source_len in captures:
        archive_file = source_path(article_group(title), title)
        archive_file.parent.mkdir(parents=True, exist_ok=True)
        archive_html = page_html(title, url, body, GROUPS, archive_file)
        local_md = ROOT / "文章" / f"{safe_name(title)}.md"
        local_page = ROOT / "文章" / f"{safe_name(title)}.html"
        md = f"> 原文：[{url}]({url})\n\n" + "\n\n".join(blocks(body)) + "\n"
        md = md.replace("](../资源/", "](../原文/资源/")
        archive_file.write_text(archive_html, encoding="utf-8")
        local_md.write_text(md, encoding="utf-8")
        local_page.write_text(local_html(title, url, archive_html), encoding="utf-8")
        print(f"{title}: 原站正文 {source_len} 字符，本地 Markdown {len(md)} 字符")
    for path, _, _, _, _ in captures:
        path.unlink()
    if not any(CAPTURE_DIR.iterdir()):
        CAPTURE_DIR.rmdir()
    for group in GROUPS:
        for item in group["articles"]:
            archive_file = source_path(group["title"], item["title"])
            if not archive_file.exists():
                continue
            source = archive_file.read_text(encoding="utf-8")
            source = re.sub(r"<aside>.*?</aside>", lambda _: archive_nav(GROUPS, archive_file), source, count=1, flags=re.S)
            archive_file.write_text(source, encoding="utf-8")


if __name__ == "__main__":
    main()
