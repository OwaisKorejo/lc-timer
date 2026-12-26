import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (name) =>
  JSON.parse(
    readFileSync(
      new URL(`../app/questions/${name}.json`, import.meta.url),
      "utf8",
    ),
  );
const archive = read("archive");
const questions = read("questions");

test("archive paths are unique SEC PDFs", () => {
  const paths = Object.values(archive)
    .flat()
    .map(([path]) => path);
  assert.ok(paths.length >= 9649);
  assert.equal(new Set(paths).size, paths.length);
  for (const path of paths) {
    assert.match(
      path,
      /^(exampapers|markingschemes|deferredexams|deferredmarkingschemes)\/\d{4}\/[\w. -]+\.pdf$/i,
    );
  }
});

test("every subject with a paper has practice and every question has cited sources", () => {
  const seen = new Set();
  for (const [subject, files] of Object.entries(archive)) {
    if (files.some(([path]) => path.startsWith("exampapers/"))) {
      assert.ok(
        questions.some((q) => q.subject === subject),
        subject,
      );
    }
  }
  for (const q of questions) {
    const key = [q.year, q.paper, q.ref].join("/");
    assert.ok(!seen.has(key), key);
    seen.add(key);
    for (const field of [
      "question",
      "topic",
      "ref",
      "level",
      "answer",
      "why",
    ]) {
      assert.ok(q[field]?.trim(), key);
    }
    for (const page of [q.page, q.schemePage]) {
      assert.ok(Number.isInteger(page) && page > 0, key);
    }
    const paper = new Map(archive[q.subject]);
    // The Early Modern rubric is part of the combined History marking scheme.
    const schemes =
      q.subject === "History (Early Modern)"
        ? new Map([...paper, ...archive.History])
        : paper;
    assert.ok(
      paper.get(`exampapers/${q.year}/${q.paper}`)?.includes(q.level),
      key,
    );
    assert.ok(
      schemes.get(`markingschemes/${q.year}/${q.scheme}`)?.includes(q.level),
      key,
    );
  }
});
