import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { sectionFor } from "./sections/index.mjs";

const root = new URL("../", import.meta.url);
const questions = JSON.parse(
  readFileSync(new URL("app/questions/questions.json", root), "utf8"),
);
const slug = (subject) =>
  subject
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "");
const sections = new Map();
for (const q of questions) {
  const file = slug(q.subject);
  if (!sections.has(file)) sections.set(file, new Set());
  sections.get(file).add(sectionFor(q));
}
const files = readdirSync(new URL("notes/", root)).filter((f) =>
  f.endsWith(".json"),
);

test("every notes file belongs to a subject and names its sections", () => {
  assert.ok(files.length > 0);
  for (const name of files) {
    const file = name.replace(/\.json$/, "");
    const notes = JSON.parse(readFileSync(new URL(`notes/${name}`, root)));
    const known = sections.get(file);
    assert.ok(known, `${name}: no subject with this file name`);
    assert.equal(slug(notes.subject), file);
    for (const section of Object.keys(notes.sections))
      assert.ok(known.has(section), `${name}: unknown section “${section}”`);
  }
});

test("notes are short headed bullet points", () => {
  for (const name of files) {
    const notes = JSON.parse(readFileSync(new URL(`notes/${name}`, root)));
    for (const [section, blocks] of Object.entries(notes.sections)) {
      const where = `${name} › ${section}`;
      assert.ok(blocks.length > 0, `${where}: empty`);
      for (const { heading, points, ...rest } of blocks) {
        assert.deepEqual(rest, {}, `${where}: unexpected fields`);
        assert.ok(heading?.trim(), `${where}: missing heading`);
        assert.ok(points?.length > 0, `${where} › ${heading}: no points`);
        for (const point of points) {
          assert.equal(typeof point, "string");
          assert.ok(point.trim(), `${where} › ${heading}: blank point`);
          assert.equal(
            point.split("**").length % 2,
            1,
            `${where} › ${heading}: unclosed **`,
          );
        }
      }
    }
  }
});
