"""Locate labelled sections. Keep the whole source page for scans or ambiguous labels."""
from collections import defaultdict
from pathlib import Path
import json
import re
import sys

import pymupdf

ROOT = Path(__file__).resolve().parents[1]
BANK = ROOT / "app/questions"


def markers(page):
    words = page.get_text("words", sort=True)
    starts = []
    for i, (x, y, _, _, text, *_) in enumerate(words):
        if x > page.rect.width * .32 or y > page.rect.height * .94:
            continue
        label = text.lower().strip()
        if label in ("question", "q.") and i + 1 < len(words):
            label = "q" + words[i + 1][4].rstrip(".:")
        if re.fullmatch(r"\d{1,2}\.", label) and x < page.rect.width * .15:
            label = "q" + label[:-1]
        if re.fullmatch(r"q\d{1,2}|\([a-z]\)", label):
            starts.append((round(y), label))
    return sorted(set(starts))


def locate(ref, starts, height):
    match = re.match(r"^Q(\d+)\s*(\([a-z]\))?", ref, re.I)
    if not match:
        return None
    question, part = "q" + match[1], (match[2] or "").lower()
    headings = [(y, label) for y, label in starts if label.startswith("q")]
    hits = [y for y, label in headings if label == question]
    if len(hits) > 1 or (headings and not hits):
        return None
    top = hits[0] if hits else 0
    bottom = next((y for y, _ in headings if y > top + 8), height)
    parts = [(y, label) for y, label in starts if top - 3 <= y < bottom - 3 and label.startswith("(")]
    anchors = [y for y, label in parts if label == part]
    if len(anchors) == 1:
        start = anchors[0]
        if not top or start - top > 36:
            top = start
        # Include all nested sections of a lettered question.
        bottom = next((y for y, label in parts if y > start + 12
                       and ord(label[1]) == ord(part[1]) + 1), bottom)
    elif not hits:
        return None
    if bottom - top < 20:
        return None
    return [max(0, top - 5), min(height, bottom - 2)]


def build(cache):
    docs = defaultdict(lambda: defaultdict(list))
    for q in json.loads((BANK / "questions.json").read_text()):
        key = f"{q['year']}/{q['paper']}/{q['ref']}"
        for folder, field, number in [("exampapers", "paper", "page"),
                                      ("markingschemes", "scheme", "schemePage")]:
            path = Path(folder, str(q["year"]), q[field])
            docs[path][q[number]].append((key, q["ref"]))

    regions = defaultdict(lambda: [None, None])
    for path, pages in docs.items():
        with pymupdf.open(cache / path) as doc:
            for n, refs in pages.items():
                page = doc[n - 1]
                starts = markers(page) if not page.rotation else []
                height = round(page.rect.height)
                width = round(page.rect.width)
                if path.name.startswith("LC067") and path.parts[0] == "exampapers":
                    height, starts = 205, []
                for key, ref in refs:
                    bounds = locate(ref, starts, height) or [0, height]
                    regions[key][0 if path.parts[0] == "exampapers" else 1] = [width, height, *bounds]
    (BANK / "regions.json").write_text("{\n" + ",\n".join(
        json.dumps(k, ensure_ascii=False) + ":" + json.dumps(regions[k])
        for k in sorted(regions)) + "\n}\n")


if __name__ == "__main__":
    build(Path(sys.argv[1]))
