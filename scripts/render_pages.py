"""Render cited pages from a local SEC archive, preserving original page numbers."""
import json
import sys
from collections import defaultdict
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import pymupdf
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
CACHE = Path(sys.argv[1])
OUTPUT = ROOT / "public" / "papers"


def render(item):
    path, numbers = item
    directory = OUTPUT / path.with_suffix("")
    directory.mkdir(parents=True, exist_ok=True)
    with pymupdf.open(CACHE / path) as doc:
        for number in numbers:
            file = directory / f"{number}.webp"
            if file.exists():
                continue
            page = doc[number - 1]
            clip = page.rect
            if path.name.startswith("LC067"):
                # Only the written instructions and assessment criteria, not scores.
                if path.parts[0] == "exampapers" and number == 8:
                    clip.y1 = 205
                elif path.parts[0] != "markingschemes" or number != 5:
                    raise ValueError(f"Check music content before publishing {path} p.{number}")
            zoom = 1200 / clip.width
            pix = page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), clip=clip, alpha=False)
            image = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
            image.save(file, "WEBP", quality=78, method=2)


if __name__ == "__main__":
    pages = defaultdict(set)
    for row in json.loads((ROOT / "app/questions/questions.json").read_text()):
        for folder, field, number in [("exampapers", "paper", "page"),
                                      ("markingschemes", "scheme", "schemePage")]:
            path = Path(folder, str(row["year"]), row[field])
            if not (CACHE / path).resolve().is_relative_to(CACHE.resolve()):
                raise ValueError(path)
            pages[path].add(row[number])
    with ProcessPoolExecutor(max_workers=3) as pool:
        list(pool.map(render, pages.items()))
    print(sum(map(len, pages.values())), "source pages")
