"""Sync the AI 编程 sidebar and archive accessible article bodies.

The source sidebar is the only authority for titles, order and categories.
Run from anywhere with: python 生成脚本/sync_source_catalog.py
"""

from __future__ import annotations

import json
import re
import time
import base64
import hashlib
from pathlib import Path
from urllib.parse import unquote_to_bytes, urljoin, urlparse

import requests
from bs4 import BeautifulSoup


ROOT = Path(__file__).resolve().parents[1]
BASE = "https://labuladong.online"
GUIDE = BASE + "/zh/ai-coding/ai-guide/"
CATALOG = ROOT / "原站目录.json"
ARCHIVE = ROOT / "原文"
ASSETS = ARCHIVE / "资源"
SESSION = requests.Session()
SESSION.headers.update({"User-Agent": "Mozilla/5.0 (compatible; PersonalOfflineArchive/1.0)"})


def fetch(url: str) -> BeautifulSoup:
    response = SESSION.get(url, timeout=30)
    response.raise_for_status()
    response.encoding = "utf-8"
    return BeautifulSoup(response.text, "html.parser")


def catalog_from_sidebar() -> list[dict]:
    nav = fetch(GUIDE).select_one("aside nav.space-y-4")
    if nav is None:
        raise RuntimeError("原站 AI 编程侧边导航未找到")
    groups = []
    for block in nav.find_all("div", recursive=False):
        button = block.find("button")
        title = button.get_text(" ", strip=True) if button else "本章导读"
        if not title:
            title = "本章导读"
        entries = []
        for a in block.select("a[href]"):
            href = a.get("href", "")
            name = a.get_text(" ", strip=True)
            if not href.startswith("/zh/ai-coding/") or name == "更新中...":
                continue
            entries.append({"title": name, "url": urljoin(BASE, href)})
        if entries:
            groups.append({"title": title, "articles": entries})
    return groups


def safe_name(name: str) -> str:
    return re.sub(r'[<>:"/\\|?*\x00-\x1f]', "_", name).rstrip(" .")


def source_path(group: str, title: str) -> Path:
    return ARCHIVE / safe_name(group) / (safe_name(title) + ".html")


def rewrite_assets(body: BeautifulSoup, page_url: str) -> None:
    ASSETS.mkdir(parents=True, exist_ok=True)
    for img in body.select("img[src]"):
        src = img["src"].strip()
        if src.startswith("data:"):
            try:
                metadata, payload = src[5:].split(",", 1)
                mime = metadata.split(";", 1)[0].lower()
                ext = {"image/png": ".png", "image/jpeg": ".jpg", "image/webp": ".webp", "image/svg+xml": ".svg", "image/gif": ".gif"}.get(mime)
                if ext is None:
                    continue
                content = base64.b64decode(payload) if ";base64" in metadata.lower() else unquote_to_bytes(payload)
                name = hashlib.sha256(content).hexdigest()[:20] + ext
                target = ASSETS / name
                if not target.exists():
                    target.write_bytes(content)
                img["src"] = "../资源/" + name
                img.attrs.pop("srcset", None)
            except (ValueError, OSError):
                continue
            continue
        url = urljoin(page_url, src)
        try:
            response = SESSION.get(url, timeout=30)
            response.raise_for_status()
            mime = response.headers.get("Content-Type", "").split(";")[0]
            ext = {"image/png": ".png", "image/jpeg": ".jpg", "image/webp": ".webp", "image/svg+xml": ".svg", "image/gif": ".gif"}.get(mime)
            if ext is None:
                continue
            name = hashlib.sha256(response.content).hexdigest()[:20] + ext
            target = ASSETS / name
            if not target.exists():
                target.write_bytes(response.content)
            img["src"] = "../资源/" + name
            img.attrs.pop("srcset", None)
        except requests.RequestException:
            pass


def page_html(title: str, url: str, body: BeautifulSoup, groups: list[dict], current: Path) -> str:
    import html

    for a in body.select("a[href]"):
        url_to_match = urljoin(url, a["href"])
        for group in groups:
            match = next((item for item in group["articles"] if item["url"] == url_to_match), None)
            if match:
                a["href"] = url_to_match
                break
        else:
            if a["href"].startswith("/"):
                a["href"] = url_to_match
    for tag in body.select("script, style, iframe, form"):
        tag.decompose()
    return f'''<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{html.escape(title)} · 原文存档</title><link rel="stylesheet" href="../存档样式.css"></head><body>{archive_nav(groups, current)}<main><div class="source">原文存档 · <a href="{html.escape(url, quote=True)}">查看原站</a></div>{body}</main></body></html>'''


def archive_nav(groups: list[dict], current: Path) -> str:
    import html

    links = ['<aside><a class="home" href="../../index.html">← 本地目录</a>']
    for group in groups:
        links.append(f'<h2>{html.escape(group["title"])}</h2>')
        for item in group["articles"]:
            target = source_path(group["title"], item["title"])
            rel = (Path("..") / target.relative_to(ARCHIVE)).as_posix()
            href = rel if target.exists() else item["url"]
            cls = ' class="current"' if target == current else ""
            links.append(f'<a{cls} href="{html.escape(href, quote=True)}">{html.escape(item["title"])}</a>')
    links.append("</aside>")
    return "".join(links)


def main() -> None:
    groups = catalog_from_sidebar()
    ARCHIVE.mkdir(exist_ok=True)
    CATALOG.write_text(json.dumps(groups, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"目录：{len(groups)} 组，{sum(len(g['articles']) for g in groups)} 篇")
    for group in groups:
        directory = ARCHIVE / safe_name(group["title"])
        directory.mkdir(exist_ok=True)
        for item in group["articles"]:
            dest = source_path(group["title"], item["title"])
            try:
                soup = fetch(item["url"])
                body = soup.select_one("main .algo-content")
                if body is None:
                    print("SKIP no body", item["title"])
                    continue
                if body.select_one("[data-vip-content]") is not None:
                    print("VIP login required", item["title"])
                    continue
                text = body.get_text(" ", strip=True)
                if len(text) < 400:
                    print("SKIP short body", item["title"], len(text))
                    continue
                rewrite_assets(body, item["url"])
                dest.write_text(page_html(item["title"], item["url"], body, groups, dest), encoding="utf-8")
                print("SAVED", group["title"], item["title"], len(text))
            except (requests.RequestException, OSError) as error:
                print("ERROR", item["title"], error)
            time.sleep(0.15)
    for group in groups:
        for item in group["articles"]:
            page = source_path(group["title"], item["title"])
            if page.exists():
                source = page.read_text(encoding="utf-8")
                source = re.sub(r"<aside>.*?</aside>", lambda _: archive_nav(groups, page), source, count=1, flags=re.S)
                page.write_text(source, encoding="utf-8")


if __name__ == "__main__":
    main()
