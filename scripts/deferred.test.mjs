import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import {
  matchesSitting,
  practiceKey,
  sourceFolder,
} from "../app/questions/sitting.mjs";
import { deferredQuestions } from "./deferred.mjs";

const read = (path) =>
  JSON.parse(readFileSync(new URL("../" + path, import.meta.url)));
const archive = read("app/questions/archive.json");
const counts = read("imports/deferred/page-counts.json");

test("identical references from different sittings stay separate", () => {
  const main = {
    sitting: "Main",
    year: 2023,
    level: "Higher",
    paper: "LC003ALP100EV.pdf",
    ref: "Q1",
    section: "Algebra",
  };
  const deferred = { ...main, sitting: "Deferred" };
  assert.notEqual(practiceKey(main), practiceKey(deferred));
  assert.equal(sourceFolder(main), "exampapers");
  assert.equal(sourceFolder(main, true), "markingschemes");
  assert.equal(sourceFolder(deferred), "deferredexams");
  assert.equal(sourceFolder(deferred, true), "deferredmarkingschemes");
  const rows = [main, deferred];
  for (const sitting of ["", "Main", "Deferred"]) {
    assert.deepEqual(
      rows.filter((q) => matchesSitting(q, sitting)),
      sitting ? [sitting === "Main" ? main : deferred] : rows,
    );
  }
});

test("all deferred years are included", () => {
  const rows = deferredQuestions();
  assert.deepEqual(
    [...new Set(rows.map((q) => q.year))],
    [2022, 2023, 2024, 2025],
  );
});

for (const [year, rows] of Map.groupBy(deferredQuestions(), (q) => q.year)) {
  test(`${year} deferred tasks cite distinct, in-range paper, insert and scheme images`, () => {
    const keys = new Set();
    for (const q of rows) {
      const key = practiceKey(q);
      assert.ok(!keys.has(key), key);
      keys.add(key);
      assert.ok(q.ref && q.section && q.parts.length, key);
      assert.equal(
        new Set(q.parts.map((p) => p.ref)).size,
        q.parts.length,
        key,
      );
      for (const part of q.parts) {
        for (const field of ["ref", "topic", "question", "answer", "why"])
          assert.ok(part[field]?.trim(), key + " " + field);
      }
      const files = new Map(archive[q.subject]);
      function check(file, pages, scheme, insert = false) {
        const path = [sourceFolder(q, scheme), q.year, file].join("/");
        assert.ok(files.has(path), key + " " + path);
        if (!insert)
          assert.ok(files.get(path).includes(q.level), key + " " + path);
        assert.ok(pages.length, path);
        assert.equal(new Set(pages).size, pages.length, path);
        for (const page of pages) {
          assert.ok(
            Number.isInteger(page) && page > 0 && page <= counts[path],
            path + ":" + page,
          );
          const image = path.replace(/\.pdf$/i, "") + "/" + page + ".webp";
          assert.ok(
            existsSync(new URL("../public/papers/" + image, import.meta.url)),
            image,
          );
        }
      }
      check(q.paper, q.pages, false);
      check(q.scheme, q.schemePages, true);
      for (const insert of q.inserts ?? []) {
        assert.ok(insert.label?.trim(), key);
        check(insert.paper, insert.pages, false, true);
      }
    }
  });
}
