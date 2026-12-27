// Writes a compact sample of each section's worked parts, the source material
// for condensing that section into notes. Run `npm run build` first.
// Usage: node scripts/notes-digest.mjs <out-dir> [subject file...]
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const [out = "/tmp/notes-digest", ...only] = process.argv.slice(2);
const catalogue = JSON.parse(
  readFileSync("app/questions/catalogue.json", "utf8"),
);
const PER_SECTION = 70;
const clip = (s = "", n) =>
  s.length > n ? s.slice(0, n).trimEnd() + "…" : s.replace(/\s+/g, " ");

for (const [subject, { file, sections }] of Object.entries(catalogue)) {
  if (only.length && !only.includes(file)) continue;
  const rows = JSON.parse(readFileSync(`public/practice/${file}.json`, "utf8"));
  mkdirSync(`${out}/${file}`, { recursive: true });
  const index = [];
  sections.forEach(({ name }, i) => {
    // Higher level and recent years first, spread across topic tags.
    const parts = rows
      .filter((q) => q.section === name)
      .sort((a, b) => (a.level === "Higher" ? -1 : 0) - (b.level === "Higher" ? -1 : 0) || b.year - a.year)
      .flatMap((q) => q.parts.map((p) => ({ ...p, level: q.level, year: q.year })));
    const byTopic = Map.groupBy(parts, (p) => p.topic);
    const picked = [];
    const seen = new Set();
    for (let round = 0; picked.length < PER_SECTION && round < 200; round++) {
      let added = false;
      for (const list of byTopic.values()) {
        const p = list[round];
        if (!p || picked.length >= PER_SECTION) continue;
        added = true;
        const key = p.question.slice(0, 80);
        if (seen.has(key)) continue;
        seen.add(key);
        picked.push(p);
      }
      if (!added) break;
    }
    const text = [
      `${subject} — ${name}`,
      `Topic tags: ${[...byTopic.keys()].join("; ")}`,
      "",
      ...picked.map(
        (p) =>
          `[${p.year} ${p.level} · ${p.topic}] Q: ${clip(p.question, 260)}\nA: ${clip(p.answer, 320)}\nWhy: ${clip(p.why, 220)}`,
      ),
    ].join("\n");
    writeFileSync(`${out}/${file}/${String(i).padStart(2, "0")}.txt`, text);
    index.push(`${String(i).padStart(2, "0")}.txt\t${name}`);
  });
  writeFileSync(`${out}/${file}/index.tsv`, index.join("\n") + "\n");
}
