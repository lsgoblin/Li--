"""Build the local catalog from the source site's sidebar order.

Run sync_source_catalog.py first to refresh 原站目录.json and source pages.
"""

from __future__ import annotations

import html
import json
import re
from pathlib import Path

from bs4 import BeautifulSoup


ROOT = Path(__file__).resolve().parents[1]
GROUPS = json.loads((ROOT / "原站目录.json").read_text(encoding="utf-8"))
CONTENT = ROOT / "文章"
ARCHIVE = ROOT / "原文"
def verified_page(title: str) -> bool:
    page = CONTENT / f"{safe_name(title)}.html"
    if not page.exists():
        return False
    vip = BeautifulSoup(page.read_text(encoding="utf-8"), "html.parser").select_one("main .algo-content [data-vip-content]")
    return vip is not None and len(vip.get_text(" ", strip=True)) >= 1000


def safe_name(name: str) -> str:
    return re.sub(r'[<>:"/\\|?*\x00-\x1f]', "_", name).rstrip(" .")


def archive_file(group: str, title: str) -> Path:
    return ARCHIVE / safe_name(group) / (safe_name(title) + ".html")


def href(item: dict, group: str, prefix: str) -> str:
    note = CONTENT / (safe_name(item["title"]) + ".html")
    source = archive_file(group, item["title"])
    if note.exists():
        return prefix + "文章/" + note.name
    if source.exists():
        return prefix + "原文/" + safe_name(group) + "/" + source.name
    return item["url"]


def category_nav(prefix: str, current: str | None = None) -> str:
    parts = []
    for group in GROUPS:
        parts.append(f'<div class="group">{html.escape(group["title"])}</div>')
        for item in group["articles"]:
            selected = ' class="current" aria-current="page"' if item["title"] == current else ""
            parts.append(f'<a{selected} href="{html.escape(href(item, group["title"], prefix), quote=True)}">{html.escape(item["title"])}</a>')
    return "".join(parts)


def build_index() -> None:
    sections = []
    for index, group in enumerate(GROUPS, 1):
        entries = []
        for item in group["articles"]:
            note = CONTENT / (safe_name(item["title"]) + ".html")
            source = archive_file(group["title"], item["title"])
            links = []
            if source.exists():
                links.append(f'<a href="原文/{html.escape(safe_name(group["title"]))}/{html.escape(source.name)}">原文</a>')
            if note.exists():
                verified = verified_page(item["title"])
                label = "正文页" if verified else "学习页"
                links.append(f'<a href="文章/{html.escape(note.name)}">{label}</a>')
            if not source.exists():
                links.append(f'<a href="{html.escape(item["url"], quote=True)}">会员原文待保存 · 原站</a>')
            entries.append(f'<li><span>{html.escape(item["title"])}</span><span class="links">{" · ".join(links)}</span></li>')
        sections.append(f'<section id="g{index}"><h2>{html.escape(group["title"])}</h2><p>{len(group["articles"])} 篇</p><ol>{"".join(entries)}</ol></section>')
    sidebar = "".join(f'<a href="#g{i}">{html.escape(group["title"])}</a>' for i, group in enumerate(GROUPS, 1))
    count = sum(len(group["articles"]) for group in GROUPS)
    archived = sum(archive_file(group["title"], item["title"]).exists() for group in GROUPS for item in group["articles"])
    verified = sum(verified_page(item["title"]) for group in GROUPS for item in group["articles"])
    page = f'''<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AI 编程文章 · 本地目录</title><style>
*{{box-sizing:border-box}}html{{scroll-behavior:smooth}}body{{margin:0;color:#172033;background:#fff;font:15px/1.65 system-ui,-apple-system,"Segoe UI","Microsoft YaHei",sans-serif}}.shell{{display:grid;grid-template-columns:260px minmax(0,1fr);min-height:100vh}}aside{{position:sticky;top:0;height:100vh;overflow:auto;padding:28px 18px;border-right:1px solid #e6e8ec;background:#fafbfc}}aside strong{{display:block;font-size:17px;margin:0 8px 25px}}aside a{{display:block;padding:8px;color:#344054;text-decoration:none;border-radius:6px}}aside a:hover{{background:#eaf2ff;color:#155eef}}main{{width:min(100%,920px);margin:0 auto;padding:40px clamp(20px,5vw,68px) 80px}}h1{{font-size:32px;line-height:1.35;margin:0}}.intro{{color:#667085;margin:10px 0 30px}}section{{scroll-margin-top:25px;border-top:1px solid #e6e8ec;padding-top:20px;margin-top:32px}}section h2{{font-size:22px;margin:0}}section p{{color:#667085;font-size:13px;margin:2px 0 14px}}ol{{list-style:none;padding:0;margin:0}}li{{display:flex;justify-content:space-between;gap:18px;padding:10px 0;border-bottom:1px solid #f0f2f4}}.links{{white-space:nowrap;font-size:13px}}a{{color:#155eef}}@media(max-width:700px){{.shell{{display:block}}aside{{position:static;height:auto;padding:16px;border-right:0;border-bottom:1px solid #e6e8ec}}aside strong{{margin:0 0 8px}}aside a{{display:inline-block;font-size:13px;padding:4px 6px}}main{{padding:26px 18px}}li{{display:block}}.links{{display:block;margin-top:3px}}}}
</style></head><body><div class="shell"><aside><strong>AI 编程文章</strong>{sidebar}</aside><main><h1>本地文章目录</h1><p class="intro">按 labuladong「AI 编程」侧边栏分类与顺序整理，共 {count} 篇；已保存原文 {archived} 篇，其中 {verified} 篇本地学习页已核对并包含存档正文。其余学习页是项目原有的笔记和离线演示。</p>{''.join(sections)}</main></div></body></html>'''
    (ROOT / "index.html").write_text(page, encoding="utf-8")


def update_learning_pages() -> int:
    count = 0
    for group in GROUPS:
        for item in group["articles"]:
            page = CONTENT / (safe_name(item["title"]) + ".html")
            if not page.exists():
                continue
            source = page.read_text(encoding="utf-8")
            sidebar = f'<aside class="leftbar"><a href="../index.html">← 本地目录</a>{category_nav("../", item["title"])}<div class="group">当前页面的章节</div><div id="left-sections"></div></aside>'
            updated, replacements = re.subn(r'<aside class="leftbar">.*?</aside>', lambda _: sidebar, source, count=1, flags=re.S)
            if replacements != 1:
                raise RuntimeError(f"找不到学习页侧栏：{page}")
            page.write_text(updated, encoding="utf-8")
            count += 1
    return count


def update_readme(note_count: int) -> None:
    count = sum(len(group["articles"]) for group in GROUPS)
    archived = sum(archive_file(group["title"], item["title"]).exists() for group in GROUPS for item in group["articles"])
    verified = sum(verified_page(item["title"]) for group in GROUPS for item in group["articles"])
    lines = ["# 本地 AI 编程文章", "", "双击 `index.html`，按原站 AI 编程侧边栏浏览文章。", "", f"原站目录共 {count} 篇，分 {len(GROUPS)} 组；已存原文 {archived} 篇；`文章/` 中有 {note_count} 篇 HTML 和 Markdown，其中 {verified} 篇已对照会员正文替换。", "", "- `原文/`：从原站页面保存的正文及图片资源。", "- `文章/`：已核对的页面和 Markdown 均为会员正文。", "- `原站目录.json`：原站侧边栏的栏目、标题和链接。", "- `生成脚本/sync_source_catalog.py`：更新目录并同步可访问的原文。", "- `生成脚本/update_learning_catalog.py`：重建本地目录和学习页侧栏。", "", "## 栏目", ""]
    for group in GROUPS:
        lines.append(f"- {group['title']}：{len(group['articles'])} 篇")
    lines += ["", "## 更新", "", "```powershell", "python 生成脚本/sync_source_catalog.py", "python 生成脚本/update_learning_catalog.py", "```", "", "若某篇原文无法读取，目录保留其原站链接，不会把本地学习笔记误标成原文。", ""]
    (ROOT / "使用说明.md").write_text("\n".join(lines), encoding="utf-8")


if __name__ == "__main__":
    build_index()
    notes = update_learning_pages()
    update_readme(notes)
    print(f"已更新目录和 {notes} 篇学习页侧栏")
