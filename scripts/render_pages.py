"""Render cited pages from a local SEC archive, preserving original page numbers."""
import json
import sys
from collections import Counter, defaultdict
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
        if not numbers or min(numbers) < 1 or max(numbers) > len(doc):
            raise ValueError(f"Invalid page range: {path}")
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
            if path.name.startswith("LC032") and not page.rotation:
                # Some tables are printed sideways without a PDF rotation flag.
                directions = Counter(
                    tuple(round(v) for v in line["dir"])
                    for block in page.get_text("dict", flags=0)["blocks"]
                    for line in block.get("lines", [])
                )
                direction = directions.most_common(1)
                if direction and direction[0][0] in [(0, -1), (0, 1)]:
                    page.set_rotation(90 if direction[0][0] == (0, -1) else 270)
                    clip = page.rect
            # Grid references and contour lines need more detail when enlarged.
            is_map = path.parts[0] == "deferredexams" and path.name.startswith("LC005CLP")
            zoom = (3000 if is_map else 1200) / clip.width
            pix = page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), clip=clip, alpha=False)
            image = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
            image.save(file, "WEBP", quality=78, method=2)


def main_pages(pages):
    for row in json.loads((ROOT / "app/questions/questions.json").read_text()):
        for folder, field, number in [("exampapers", "paper", "page"),
                                      ("markingschemes", "scheme", "schemePage")]:
            path = Path(folder, str(row["year"]), row[field])
            if not (CACHE / path).resolve().is_relative_to(CACHE.resolve()):
                raise ValueError(path)
            pages[path].add(row[number])
    accounting = json.loads((ROOT / "scripts/accounting-pages.json").read_text())
    context = json.loads((ROOT / "scripts/context-pages.json").read_text())
    for key, source in accounting.items():
        year, paper, _ = key.split("/")
        pages[Path("exampapers", year, paper)].update(source["pages"])
        pages[Path("markingschemes", year, source["scheme"])].update(source["schemePages"])
        if extra := source.get("extraScheme"):
            pages[Path("markingschemes", year, extra["file"])].add(extra["page"])
    inserts = json.loads((ROOT / "scripts/spanish-inserts.json").read_text())
    for year, paper in inserts.items():
        pages[Path("exampapers", year, paper)].add(1)
    for key, numbers in context.items():
        year, paper, _ = key.split("/", 2)
        pages[Path("exampapers", year, paper)].update(numbers)


if __name__ == "__main__":
    pages = defaultdict(set)
    if "--deferred-only" not in sys.argv:
        main_pages(pages)
    for batch in sorted((ROOT / "imports/deferred").glob("*/questions.json")):
        year = batch.parent.name
        for row in json.loads(batch.read_text()):
            for folder, name, numbers in [
                ("deferredexams", row["paper"], row["pages"]),
                ("deferredmarkingschemes", row["scheme"], row["schemePages"]),
                *(("deferredexams", i["paper"], i["pages"]) for i in row.get("inserts", [])),
            ]:
                if Path(name).name != name or not name.endswith(".pdf"):
                    raise ValueError(name)
                pages[Path(folder, year, name)].update(numbers)
    with ProcessPoolExecutor(max_workers=3) as pool:
        list(pool.map(render, pages.items()))
    print(sum(map(len, pages.values())), "source pages")
