import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { deferredQuestions } from "./deferred.mjs";
import { practiceQuestions } from "./practice.mjs";

const read = (name) =>
  JSON.parse(readFileSync(`app/questions/${name}.json`, "utf8"));
const bank = read("questions");
const context = JSON.parse(readFileSync("scripts/context-pages.json", "utf8"));
const inserts = JSON.parse(
  readFileSync("scripts/spanish-inserts.json", "utf8"),
);
const deferred = Map.groupBy(deferredQuestions(), (q) => q.subject);
const catalogue = {};
mkdirSync("public/practice", { recursive: true });

// The finder and section lists shouldn't download the full question bank.
for (const [subject, raw] of Map.groupBy(bank, (q) => q.subject)) {
  const rows = practiceQuestions(raw, context, inserts);
  rows.push(...(deferred.get(subject) ?? []));
  const sections = new Map();
  for (const q of rows) {
    const entry = sections.get(q.section) ?? { count: 0, tags: new Set() };
    entry.count++;
    for (const part of q.parts) entry.tags.add(part.topic);
    sections.set(q.section, entry);
  }
  const file = subject
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "");
  writeFileSync(`public/practice/${file}.json`, JSON.stringify(rows));
  catalogue[subject] = {
    file,
    count: rows.length,
    sections: Array.from(sections, ([name, { count, tags }]) => ({
      name,
      count,
      tags: [...tags],
    })),
  };
}
writeFileSync("app/questions/catalogue.json", JSON.stringify(catalogue));
