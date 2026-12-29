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

test("the finder waits for explicit selections and never substitutes a different option", () => {
  const docs = paperDocuments(archive["Agricultural Science"]);
  for (const args of [[], ["2026"], ["2026", "Higher"]]) {
    const result = paperSelection(docs, ...args);
    assert.deepEqual(
      [result.year, result.level, result.language],
      [args[0] ?? "", args[1] ?? "", ""],
    );
    assert.deepEqual(result.matches, []);
  }
  assert.deepEqual(
    paperSelection(docs, "2026", "Higher", "English").matches.map(
      (d) => d.scheme,
    ),
    [false, true],
  );
  const irish = paperSelection(
    paperDocuments(archive.Irish),
    "2025",
    "Higher",
    "English",
  );
  assert.equal(irish.language, "");
  assert.deepEqual(irish.matches, []);
  assert.ok(
    paperSelection(
      paperDocuments(archive.Irish),
      "2025",
      "Higher",
      "Irish",
    ).matches.some((d) => d.deferred),
  );
  const art = paperSelection(
    paperDocuments(archive.Art),
    "2026",
    "Higher",
    "English",
  );
  assert.ok(art.matches.some((d) => d.language === "Bilingual"));
  assert.ok(!art.matches.some((d) => d.language === "Irish"));
});
