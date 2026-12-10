"""Apply five authenticated article captures to the local HTML and Markdown.

Captures are created from the signed-in in-app browser's article DOM. The
temporary capture JSON is removed after a successful update.
"""

from __future__ import annotations

import html
import json
import re
from pathlib import Path
from urllib.parse import urljoin

from bs4 import BeautifulSoup, NavigableString, Tag

from sync_source_catalog import ARCHIVE, ROOT, archive_nav, page_html, rewrite_assets, source_path
from update_learning_catalog import GROUPS, category_nav


CAPTURE_DIR = ARCHIVE / "_capture"
GROUP = "Agent 开发基础"
ARTICLES = [
    ("01-ai-chatbot", "动手实现一个 AI 聊天机器人", "https://labuladong.online/zh/ai-coding/basics/ai-chatbot/"),
    ("02-rag-qa-bot", "动手实现一个 RAG 问答机器人", "https://labuladong.online/zh/ai-coding/basics/rag-qa-bot/"),
    ("03-rag-principles", "RAG 原理和使用场景", "https://labuladong.online/zh/ai-coding/basics/rag-principles/"),
    ("04-coding-agent", "动手实现一个 Coding Agent", "https://labuladong.online/zh/ai-coding/basics/coding-agent/"),
    ("05-agent-sdk", "用 Agent SDK 简化开发", "https://labuladong.online/zh/ai-coding/basics/agent-sdk/"),
]


def inline(node: Tag | NavigableString) -> str:
    if isinstance(node, NavigableString):
        return str(node)
    if node.name in {"button", "svg", "script", "style", "input", "textarea", "select"}:
        return ""
    if node.name == "br":
        return "\n"
    content = "".join(inline(child) for child in node.children)
    if node.name == "a":
        if "anchor-link" in node.get("class", []) or node.get("aria-hidden") == "true":
            return ""
        label = content.strip()
        return f"[{label}]({node.get('href', '')})" if label else ""
    if node.name == "code":
        return f"`{content}`"
    if node.name in {"strong", "b"}:
        return f"**{content.strip()}**"
    if node.name in {"em", "i"}:
        return f"*{content.strip()}*"
    return content


def code_text(pre: Tag) -> str:
    lines = pre.select("span.line")
    return "\n".join(line.get_text() for line in lines) if lines else pre.get_text("\n")


def blocks(node: Tag) -> list[str]:
    result = []
    for child in node.children:
        if not isinstance(child, Tag):
            continue
        name = child.name
        if name in {"h1", "h2", "h3", "h4", "h5", "h6"}:
            level = int(name[1])
            label = inline(child).replace("¶", "").strip()
            result.append("#" * level + " " + label)
        elif name == "p":
            value = inline(child).strip()
            if value:
                result.append(value)
        elif name == "pre":
            result.append("```\n" + code_text(child).rstrip() + "\n```")
        elif name in {"ul", "ol"}:
            rows = []
            for i, li in enumerate(child.find_all("li", recursive=False), 1):
                prefix = f"{i}." if name == "ol" else "-"
                rows.append(f"{prefix} {inline(li).strip()}")
            if rows:
                result.append("\n".join(rows))
        elif name == "blockquote":
            quote = "\n\n".join(blocks(child)) or inline(child).strip()
            if quote:
                result.append("\n".join("> " + line for line in quote.splitlines()))
        elif name == "img":
            result.append(f"![{child.get('alt', '')}]({child.get('src', '')})")
        elif name == "table":
            result.append(str(child))
        elif name == "svg":
            if child.get("id", "").startswith("mermaid-"):
                result.append(str(child))
        elif child.has_attr("data-project-container"):
            result.append(str(child))
        elif name == "div" and any(cls.startswith("bg-purple") for cls in child.get("class", [])):
            result.append("> " + " ".join(child.get_text(" ", strip=True).split()))
        elif name in {"button", "script", "style", "input", "textarea", "select", "form"}:
            continue
        else:
            result.extend(blocks(child))
    return result


def prepare_body(raw_html: str, source_url: str) -> Tag:
    soup = BeautifulSoup(raw_html, "html.parser")
    body = soup.select_one(".algo-content")
    if body is None:
        raise ValueError("文章正文节点不存在")
    vip = body.select_one("[data-vip-content]")
    if vip is None or len(vip.get_text(" ", strip=True)) < 1000:
        raise ValueError("会员正文尚未完整加载")
    for panel in list(body.select('[data-slot="resizable-panel-group"]')):
        wrapper = panel.find_parent("div", class_=lambda classes: classes and "my-6" in classes)
        if wrapper:
            note = soup.new_tag("p", attrs={"class": "interactive-note"})
            link = soup.new_tag("a", href=source_url)
            link.string = "交互演示请在原站打开"
            note.append(link)
            wrapper.replace_with(note)
    for tag in list(body.select("button, input, textarea, select, script, style, iframe, form, noscript")):
        tag.decompose()
    for a in body.select("a[href]"):
        if a["href"].startswith("/"):
            a["href"] = urljoin(source_url, a["href"])
    rewrite_assets(body, source_url)
    return body


def local_html(title: str, source_url: str, archived_html: str) -> str:
    sidebar = f'<aside class="leftbar"><a class="home" href="../index.html">← 本地目录</a>{category_nav("../", title)}</aside>'
    page = re.sub(r"<aside>.*?</aside>", lambda _: sidebar, archived_html, count=1, flags=re.S)
    page = page.replace('href="../存档样式.css"', 'href="../原文/存档样式.css"')
    page = page.replace('src="../资源/', 'src="../原文/资源/')
    return page


def main() -> None:
    results = []
    for capture_name, title, url in ARTICLES:
        capture_file = CAPTURE_DIR / f"{capture_name}.json"
        capture = json.loads(capture_file.read_text(encoding="utf-8"))
        if title not in capture.get("title", ""):
            raise ValueError(f"浏览器页面标题不符：{capture_name}")
        body = prepare_body(capture["html"], url)
        archive_file = source_path(GROUP, title)
        archive_file.parent.mkdir(parents=True, exist_ok=True)
        archive_html = page_html(title, url, body, GROUPS, archive_file)
        md = f"> 原文：[{url}]({url})\n\n" + "\n\n".join(blocks(body)) + "\n"
        local_md = ROOT / "文章" / f"{title}.md"
        local_page = ROOT / "文章" / f"{title}.html"
        archive_file.write_text(archive_html, encoding="utf-8")
        local_md.write_text(md, encoding="utf-8")
        local_page.write_text(local_html(title, url, archive_html), encoding="utf-8")
        results.append((title, len(capture["text"]), len(md)))
    for capture_name, _, _ in ARTICLES:
        (CAPTURE_DIR / f"{capture_name}.json").unlink()
    CAPTURE_DIR.rmdir()
    print("已替换 5 篇：")
    for title, source_len, md_len in results:
        print(f"{title}: 原站正文 {source_len} 字符，本地 Markdown {md_len} 字符")


def refresh_from_archives() -> None:
    for _, title, url in ARTICLES:
        archive_file = source_path(GROUP, title)
        source = archive_file.read_text(encoding="utf-8")
        source = re.sub(r"<aside>.*?</aside>", lambda _: archive_nav(GROUPS, archive_file), source, count=1, flags=re.S)
        archive_file.write_text(source, encoding="utf-8")
        body = BeautifulSoup(source, "html.parser").select_one("main .algo-content")
        md = f"> 原文：[{url}]({url})\n\n" + "\n\n".join(blocks(body)) + "\n"
        (ROOT / "文章" / f"{title}.md").write_text(md, encoding="utf-8")
        (ROOT / "文章" / f"{title}.html").write_text(local_html(title, url, source), encoding="utf-8")
    print("已从原文存档刷新五篇 HTML 与 Markdown")


if __name__ == "__main__":
    import sys

    if "--refresh" in sys.argv:
        refresh_from_archives()
    else:
        main()
        refresh_from_archives()
