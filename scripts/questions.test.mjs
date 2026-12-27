import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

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

// Higher schemes also contain these practical rubrics and shared Irish transcripts.
const sharedSchemes = new Map([
  ["2005/LC029CLP029EV.pdf", ["Common", "LC029ALP1EV.pdf", 39, 40]],
  ["2007/LC029CLP029EV.pdf", ["Common", "LC029ALPO00EV.pdf", 38, 38]],
  ["2007/LC014GLP011EV.pdf", ["Ordinary", "LC014ALPO00EV.pdf", 15, 28]],
  ["2008/LC029CLP029EV.pdf", ["Common", "LC029ALP000EV.pdf", 37, 38]],
  ["2009/LC029CLP029EV.pdf", ["Common", "LC029ALP000EV.pdf", 32, 34]],
  ["2009/LC001GLPA001IV.pdf", ["Ordinary", "LC001ALP000IV.pdf", 28, 31]],
  ["2010/LC029CLP029EV.pdf", ["Common", "LC029ALP000EV.pdf", 36, 38]],
  ["2010/LC001GLPA00IV.pdf", ["Ordinary", "LC001ALP000EV.pdf", 26, 30]],
  ["2012/LC027CLP018EV.pdf", ["Common", "LC027ALP000EV.pdf", 22, 22]],
  ["2012/LC029CLP018EV.pdf", ["Common", "LC029ALP000EV.pdf", 36, 38]],
  ["2013/LC027CLP018EV.pdf", ["Common", "LC027ALP000EV.pdf", 22, 22]],
  ["2013/LC029CLP018EV.pdf", ["Common", "LC029ALP000EV.pdf", 38, 40]],
  ["2014/LC027CLP018EV.pdf", ["Common", "LC027ALP000EV.pdf", 22, 22]],
  ["2014/LC029CLP018EV.pdf", ["Common", "LC029ALP000EV.pdf", 44, 46]],
  ["2015/LC027CLP018EV.pdf", ["Common", "LC027ALP000EV.pdf", 24, 24]],
  ["2015/LC029CLP018EV.pdf", ["Common", "LC029ALP000EV.pdf", 44, 46]],
  ["2016/LC027CLP018EV.pdf", ["Common", "LC027ALP000EV.pdf", 24, 24]],
  ["2016/LC029CLP018EV.pdf", ["Common", "LC029ALP000EV.pdf", 40, 42]],
  ["2017/LC027CLP018EV.pdf", ["Common", "LC027ALP000EV.pdf", 25, 25]],
  ["2017/LC029CLP018EV.pdf", ["Common", "LC029ALP000EV.pdf", 39, 41]],
  ["2018/LC027CLP034EV.pdf", ["Common", "LC027ALP000EV.pdf", 27, 27]],
  ["2018/LC027CLP035EV.pdf", ["Common", "LC027ALP000EV.pdf", 28, 28]],
  ["2018/LC027CLP036EV.pdf", ["Common", "LC027ALP000EV.pdf", 29, 29]],
  ["2018/LC029CLP034EV.pdf", ["Common", "LC029ALP000EV.pdf", 40, 43]],
  ["2018/LC029CLP035EV.pdf", ["Common", "LC029ALP000EV.pdf", 46, 49]],
  ["2018/LC029CLP036EV.pdf", ["Common", "LC029ALP000EV.pdf", 52, 55]],
  ["2019/LC027CLP034BV.pdf", ["Common", "LC027ALP000EV.pdf", 26, 26]],
  ["2019/LC027CLP035BV.pdf", ["Common", "LC027ALP000EV.pdf", 27, 27]],
  ["2019/LC027CLP036BV.pdf", ["Common", "LC027ALP000EV.pdf", 28, 28]],
  ["2019/LC029CLP034EV.pdf", ["Common", "LC029ALP000EV.pdf", 44, 47]],
  ["2019/LC029CLP035EV.pdf", ["Common", "LC029ALP000EV.pdf", 50, 53]],
  ["2019/LC029CLP036EV.pdf", ["Common", "LC029ALP000EV.pdf", 56, 59]],
  ["2022/LC027CLP034BV.pdf", ["Common", "LC027ALP000EV.pdf", 30, 30]],
  ["2022/LC027CLP035BV.pdf", ["Common", "LC027ALP000EV.pdf", 31, 31]],
  ["2022/LC027CLP036BV.pdf", ["Common", "LC027ALP000EV.pdf", 32, 32]],
  ["2022/LC029CLP034EV.pdf", ["Common", "LC029ALP000EV.pdf", 41, 44]],
  ["2022/LC029CLP035EV.pdf", ["Common", "LC029ALP000EV.pdf", 46, 49]],
  ["2022/LC029CLP036EV.pdf", ["Common", "LC029ALP000EV.pdf", 51, 54]],
  ["2023/LC027CLP034BV.pdf", ["Common", "LC027ALP000EV.pdf", 29, 29]],
  ["2023/LC027CLP035BV.pdf", ["Common", "LC027ALP000EV.pdf", 30, 30]],
  ["2023/LC027CLP036BV.pdf", ["Common", "LC027ALP000EV.pdf", 31, 31]],
  ["2023/LC029CLP034EV.pdf", ["Common", "LC029ALP000EV.pdf", 45, 48]],
  ["2023/LC029CLP035EV.pdf", ["Common", "LC029ALP000EV.pdf", 50, 53]],
  ["2023/LC029CLP036EV.pdf", ["Common", "LC029ALP000EV.pdf", 55, 58]],
  ["2024/LC027CLP034BV.pdf", ["Common", "LC027ALP000EV.pdf", 31, 31]],
  ["2024/LC027CLP035BV.pdf", ["Common", "LC027ALP000EV.pdf", 32, 32]],
  ["2024/LC027CLP036BV.pdf", ["Common", "LC027ALP000EV.pdf", 33, 33]],
  ["2024/LC029CLP034EV.pdf", ["Common", "LC029ALP000EV.pdf", 48, 51]],
  ["2024/LC029CLP035EV.pdf", ["Common", "LC029ALP000EV.pdf", 53, 56]],
  ["2024/LC029CLP036EV.pdf", ["Common", "LC029ALP000EV.pdf", 58, 61]],
  ["2025/LC027CLP034BV.pdf", ["Common", "LC027ALP000EV.pdf", 32, 32]],
  ["2025/LC027CLP035BV.pdf", ["Common", "LC027ALP000EV.pdf", 33, 33]],
  ["2025/LC027CLP036BV.pdf", ["Common", "LC027ALP000EV.pdf", 34, 34]],
  ["2025/LC029CLP034EV.pdf", ["Common", "LC029ALP000EV.pdf", 49, 52]],
  ["2025/LC029CLP035EV.pdf", ["Common", "LC029ALP000EV.pdf", 54, 57]],
  ["2025/LC029CLP036EV.pdf", ["Common", "LC029ALP000EV.pdf", 59, 62]],
  ["2026/LC027CLP034BV.pdf", ["Common", "LC027ALP000EV.pdf", 32, 32]],
  ["2026/LC027CLP035BV.pdf", ["Common", "LC027ALP000EV.pdf", 33, 33]],
  ["2026/LC027CLP036BV.pdf", ["Common", "LC027ALP000EV.pdf", 34, 34]],
  ["2026/LC029CLP034EV.pdf", ["Common", "LC029ALP000EV.pdf", 55, 57]],
  ["2026/LC029CLP035EV.pdf", ["Common", "LC029ALP000EV.pdf", 59, 61]],
  ["2026/LC029CLP036EV.pdf", ["Common", "LC029ALP000EV.pdf", 63, 65]],
]);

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
    const schemePath = `markingschemes/${q.year}/${q.scheme}`;
    assert.ok(schemes.has(schemePath), key);
    const shared = sharedSchemes.get(`${q.year}/${q.paper}`);
    if (shared) {
      const [level, scheme, first, last] = shared;
      assert.equal(q.level, level, key);
      assert.equal(q.scheme, scheme, key);
      assert.ok(q.schemePage >= first && q.schemePage <= last, key);
    } else if (schemePath === "markingschemes/2001/LC032ALP1EV.pdf") {
      // The Accounting PDF contains both levels despite its Higher label.
      const [first, last] = q.level === "Ordinary" ? [23, 34] : [3, 22];
      assert.ok(q.schemePage >= first && q.schemePage <= last, key);
    } else {
      assert.ok(schemes.get(schemePath).includes(q.level), key);
    }
  }
});

import { examOrder } from "../app/questions/order.mjs";

test("changing year order keeps level, paper, question and subpart order", () => {
  const row = (year, ref, paper = "P1", level = "Higher") => ({
    year,
    ref,
    paper,
    level,
    page: 2,
  });
  const oldest = row(2001, "Q10");
  const recent = [
    row(2026, "Q2 (a)(iv)"),
    row(2026, "Q2 (a)(v)"),
    row(2026, "Q2 (a)(ix)"),
    row(2026, "Q4 (h)"),
    row(2026, "Q4 (i)"),
    row(2026, "Q4 (j)"),
    row(2026, "Q10"),
    row(2026, "Q1", "P2"),
    row(2026, "Q1", "P1", "Ordinary"),
  ];
  const mixed = [oldest, ...recent].reverse();
  assert.deepEqual(mixed.slice().sort(examOrder()), [...recent, oldest]);
  assert.deepEqual(mixed.slice().sort(examOrder(true)), [oldest, ...recent]);
});

test("every question and answer has a source image with valid crop bounds", () => {
  const regions = read("regions");
  const checked = new Set();
  for (const q of questions) {
    const key = [q.year, q.paper, q.ref].join("/");
    const pair = regions[key];
    assert.equal(pair?.length, 2, key);
    for (const [index, folder, file, page] of [
      [0, "exampapers", q.paper, q.page],
      [1, "markingschemes", q.scheme, q.schemePage],
    ]) {
      const [width, height, top, bottom] = pair[index];
      assert.ok(width > 0 && top >= 0 && top < bottom && bottom <= height, key);
      const path = `../public/papers/${folder}/${q.year}/${file.replace(/\.pdf$/i, "")}/${page}.webp`;
      if (checked.has(path)) continue;
      const bytes = readFileSync(new URL(path, import.meta.url));
      assert.equal(bytes.toString("ascii", 8, 12), "WEBP", path);
      checked.add(path);
    }
  }
  assert.equal(Object.keys(regions).length, questions.length);
});

test("both 2009 Link Modules schemes appear under Common level", () => {
  const files = new Map(archive["Link Modules"]);
  for (const language of ["EV", "IV"]) {
    assert.equal(
      files.get(`markingschemes/2009/LC462ALP000${language}.pdf`),
      `Common Level (${language})`,
    );
  }
});

import { sectionFor } from "./sections/index.mjs";

test("all practice entries belong to a subject section, not a list of prompt tags", () => {
  for (const [subject, rows] of Map.groupBy(questions, (q) => q.subject)) {
    const sections = new Set(rows.map(sectionFor));
    for (const section of sections) {
      assert.ok(section?.trim() && !/undefined|null/.test(section), subject);
    }
    if (rows.length > 100) {
      assert.ok(
        sections.size < new Set(rows.map((q) => q.topic)).size,
        subject,
      );
    }
  }
});

test("English sections follow the paper, not the title or writing genre", () => {
  const english = questions.filter((q) => q.subject === "English");
  assert.deepEqual(
    new Set(english.map(sectionFor)),
    new Set([
      "Reading Comprehension",
      "Composition",
      "Single Text",
      "Comparative Study",
      "Unseen Poetry",
      "Prescribed Poetry",
    ]),
  );
  for (const q of english) {
    if (/^(Section )?II\b/.test(q.ref)) {
      assert.equal(
        sectionFor(q),
        q.paper.includes("LP1") ? "Composition" : "Comparative Study",
        q.ref,
      );
    }
  }
});

test("Business has a single list of syllabus units, ABQ and initials", () => {
  const business = questions.filter((q) => q.subject === "Business");
  const sections = new Set(business.map(sectionFor));
  assert.equal(sections.size, 28);
  assert.equal([...sections].filter((s) => /^[1-7]\.\d /.test(s)).length, 26);
  for (const q of business) {
    if (/^ABQ\b/.test(q.ref)) assert.equal(sectionFor(q), "ABQ");
    else if (
      ["Gearing", "Liquidity", "Profitability"].includes(q.topic) &&
      sectionFor(q) !== "ABQ"
    )
      assert.match(sectionFor(q), /^4\.4 /);
  }
});

import { practiceQuestions } from "./practice.mjs";

const inserts = JSON.parse(
  readFileSync(new URL("./spanish-inserts.json", import.meta.url)),
);
const context = JSON.parse(
  readFileSync(new URL("./context-pages.json", import.meta.url)),
);
test("practice keeps all parts and original pages together within their own papers", () => {
  const unclaimed = new Set(Object.keys(context));
  const videos = JSON.parse(
    readFileSync(new URL("./studyclix.json", import.meta.url)),
  );
  const unmatched = new Set(Object.keys(videos));
  const files = new Set();
  for (const [subject, rows] of Map.groupBy(questions, (q) => q.subject)) {
    const cards = practiceQuestions(rows, context, inserts);
    const seen = new Set();
    const byRef = new Map(
      rows.map((q) => [[q.year, q.paper, q.ref].join("/"), q]),
    );
    for (const card of cards) {
      const number = card.ref.match(/^Q\d+\b/)?.[0];
      const source = `${card.year}/${card.paper}/${number}`;
      assert.equal(card.video, videos[source], source);
      if (card.video) {
        assert.match(card.video, /^[a-zA-Z0-9_-]{11}$/);
        unmatched.delete(source);
      }
      const key = [card.year, card.paper, card.section, card.ref].join("/");
      assert.ok(!seen.has(key), key);
      seen.add(key);
      for (const part of card.parts) {
        const id = [card.year, card.paper, part.ref].join("/");
        const q = byRef.get(id);
        assert.ok(q && q.scheme === card.scheme && q.level === card.level, id);
        assert.ok(
          card.pages.includes(q.page) &&
            card.schemePages.includes(q.schemePage),
          id,
        );
        assert.ok(
          (context[id] ?? []).every((p) => card.pages.includes(p)),
          id,
        );
        byRef.delete(id);
        unclaimed.delete(id);
      }
      for (const [folder, file, pages] of [
        ["exampapers", card.paper, card.pages],
        ...(card.insert ? [["exampapers", card.insert, [1]]] : []),
        ["markingschemes", card.scheme, card.schemePages],
        ...(card.extraScheme
          ? [["markingschemes", card.extraScheme.file, [card.extraScheme.page]]]
          : []),
      ]) {
        assert.deepEqual(
          pages,
          [...new Set(pages)].sort((a, b) => a - b),
          key,
        );
        for (const page of pages)
          files.add(
            `../public/papers/${folder}/${card.year}/${file.replace(/\.pdf$/i, "")}/${page}.webp`,
          );
      }
    }
    assert.equal(byRef.size, 0, subject);
  }
  assert.equal(unclaimed.size, 0);
  assert.deepEqual([...unmatched], []);
  for (const path of files)
    assert.ok(existsSync(new URL(path, import.meta.url)), path);
});

test("Accounting includes complete statements, independent options and workings", () => {
  const cards = practiceQuestions(
    questions.filter((q) => q.subject === "Accounting"),
    context,
  );
  assert.equal(cards.length, 480);
  for (const [paper, entries] of Map.groupBy(
    cards,
    (q) => q.year + "/" + q.paper,
  )) {
    const expected = entries[0].year >= 2021 ? ["Q1A", "Q1B"] : ["Q1"];
    assert.deepEqual(
      new Set(entries.map((q) => q.ref)),
      new Set([...expected, "Q2", "Q3", "Q4", "Q5", "Q6", "Q7", "Q8", "Q9"]),
      paper,
    );
  }
  const current = cards.filter((q) => q.year === 2026 && q.level === "Higher");
  const club = current.find((q) => q.ref === "Q3");
  assert.equal(club.section, "Club Accounts");
  assert.deepEqual(club.pages, [8, 9]);
  assert.deepEqual(club.schemePages, [13, 14, 15]);
  assert.equal(
    current.find((q) => q.ref === "Q1A").section,
    "Final Accounts – Company",
  );
  assert.deepEqual(current.find((q) => q.ref === "Q1A").schemePages, [3, 4, 5]);
});

test("independent maths parts remain separate, nested parts share context", () => {
  const maths = practiceQuestions(
    questions.filter((q) => q.year === 2025 && q.paper === "LC003ALP100EV.pdf"),
    context,
  );
  assert.ok(maths.some((q) => q.ref === "Q2 (a)"));
  assert.ok(maths.some((q) => q.ref === "Q2 (b)" && q.parts.length === 3));
  const biology = practiceQuestions(
    questions.filter((q) => q.year === 2025 && q.paper === "LC025ALP040EV.pdf"),
    context,
  );
  assert.ok(
    biology.some((q) => q.ref === "Q11 (b), Q11 (c)" && q.parts.length === 10),
  );
});

import { readNotes } from "./notes.mjs";
import { deferredQuestions } from "./deferred.mjs";

test("each practice topic has three distinct revision points and no orphan notes", () => {
  const notes = readNotes();
  const deferred = Map.groupBy(deferredQuestions(), (q) => q.subject);
  for (const [subject, rows] of Map.groupBy(questions, (q) => q.subject)) {
    const cards = practiceQuestions(rows, context, inserts);
    cards.push(...(deferred.get(subject) ?? []));
    const topics = notes.get(subject);
    assert.ok(topics, subject);
    assert.deepEqual(
      new Set(Object.keys(topics)),
      new Set(cards.map((q) => q.section)),
      subject,
    );
    for (const [section, points] of Object.entries(topics)) {
      const label = subject + ": " + section;
      assert.ok(Array.isArray(points), label);
      assert.equal(points.length, 3, label);
      assert.equal(new Set(points).size, 3, label);
      assert.ok(
        points.every((p) => typeof p === "string" && p.trim()),
        label,
      );
    }
    notes.delete(subject);
  }
  assert.equal(notes.size, 0);
});
