#!/usr/bin/env python3
"""主题标签闸门：检查论文主题覆盖与农业主主题。"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

from agriculture_scope import is_agriculture_direction


ROOT = Path(__file__).resolve().parent.parent
DATA_FILE = ROOT / "data" / "papers.js"
THEME_FILE = ROOT / "data" / "theme-tags.json"


def theme_issues(papers: list[dict], themes: dict) -> list[tuple[dict, str]]:
    catalog = (ROOT / "data" / "agriculture-topics.js").read_text(encoding="utf-8")
    groups = json.loads(catalog.removeprefix("window.AgricultureTopics = ").strip().removesuffix(";"))
    main_topics = {topic for topics in groups.values() for topic in topics}
    issues = []
    for paper in papers:
        tags = themes.get(str(paper.get("doi") or "").lower())
        if is_agriculture_direction(paper.get("direction")):
            if (
                not isinstance(tags, list)
                or not 1 <= len(tags) <= 3
                or not all(isinstance(tag, str) and tag.strip() == tag and tag for tag in tags)
                or tags[0] not in main_topics
                or len(set(tags)) != len(tags)
            ):
                issues.append((paper, "农业方向须有一个目录内的主主题，最多两个不同的辅助标签"))
            elif tags != paper.get("tags"):
                issues.append((paper, "农业主题与网站数据不一致，请重跑同步"))
        elif not tags:
            issues.append((paper, "缺少主题标签"))
    return issues


def check() -> int:
    source = DATA_FILE.read_text(encoding="utf-8")
    match = re.search(r"=\s*(\[.*\])\s*;?\s*$", source, re.S)
    if not match:
        raise SystemExit(f"解析失败: {DATA_FILE}")
    themes = json.loads(THEME_FILE.read_text(encoding="utf-8")) if THEME_FILE.exists() else {}
    issues = theme_issues(json.loads(match.group(1)), themes)
    if issues:
        print(f"❌ 主题标签闸门未通过：{len(issues)} 篇论文需处理")
        for paper, reason in issues[:20]:
            print(f"   - {paper.get('title', '')[:70]} · {paper.get('doi')} · {reason}")
        if len(issues) > 20:
            print(f"   …其余 {len(issues) - 20} 篇略")
        print("核对 data/theme-tags.json 后重跑同步。普通方向可用 fill_theme_tags.py 辅助补齐。")
        return 1
    print("✅ 主题标签闸门通过")
    return 0


def main() -> None:
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass
    parser = argparse.ArgumentParser(description="主题标签闸门")
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    if not args.check:
        parser.print_help()
        return
    raise SystemExit(check())


if __name__ == "__main__":
    main()
