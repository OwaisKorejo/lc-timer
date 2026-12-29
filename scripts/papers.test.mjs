import test from "node:test";
import assert from "node:assert/strict";
import archive from "../app/questions/archive.json" with { type: "json" };
import { paperDocuments, paperSelection } from "../app/questions/papers.mjs";

test("every archive file is reachable with its own year, level and language", () => {
  for (const files of Object.values(archive)) {
    const docs = paperDocuments(files);
    for (const doc of docs) {
      const { matches } = paperSelection(
        docs,
        doc.year,
        doc.level,
        doc.language,
      );
      assert.ok(matches.includes(doc), doc.path);
      assert.equal(doc.scheme, doc.path.includes("markingschemes/"));
      assert.equal(doc.deferred, doc.path.startsWith("deferred"));
    }
  }
});

test("the finder defaults to the latest available exam and adapts to changed filters", () => {
  const { year, level, language, matches } = paperSelection(
    paperDocuments(archive["Agricultural Science"]),
  );
  assert.deepEqual([year, level, language], ["2026", "Higher", "English"]);
  assert.deepEqual(
    matches.map((d) => d.scheme),
    [false, true],
  );
  const irish = paperSelection(
    paperDocuments(archive.Irish),
    "2025",
    "Higher",
    "English",
  );
  assert.equal(irish.language, "Irish");
  assert.ok(irish.matches.some((d) => d.deferred));
  const art = paperSelection(
    paperDocuments(archive.Art),
    "2026",
    "Higher",
    "English",
  );
  assert.ok(art.matches.some((d) => d.language === "Bilingual"));
  assert.ok(!art.matches.some((d) => d.language === "Irish"));
});
