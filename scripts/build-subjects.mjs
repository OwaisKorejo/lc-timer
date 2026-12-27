import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { sectionFor } from "./sections/index.mjs";

const read = (name) =>
  JSON.parse(readFileSync(`app/questions/${name}.json`, "utf8"));
const bank = read("questions");
const regions = read("regions");
const catalogue = {};
mkdirSync("public/practice", { recursive: true });

// The finder and section lists shouldn't download the full question bank.
for (const [subject, rows] of Map.groupBy(bank, (q) => q.subject)) {
  const sections = new Map();
  for (const q of rows) {
    q.section = sectionFor(q);
    q.crops = regions[`${q.year}/${q.paper}/${q.ref}`];
    if (!q.section || !q.crops)
      throw Error(
        `Missing section or crop for ${subject}: ${q.year} ${q.ref} (${q.topic})`,
      );
    const entry = sections.get(q.section) ?? { count: 0, tags: new Set() };
    entry.count++;
    entry.tags.add(q.topic);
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
