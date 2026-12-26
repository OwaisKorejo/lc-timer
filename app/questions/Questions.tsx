"use client";

import { useEffect, useState } from "react";
import archive from "./archive.json";
import bank from "./questions.json";
import "./questions.css";

type Subject = keyof typeof archive;
type Question = (typeof bank)[number];
const types = {
  exampapers: "Exam paper",
  markingschemes: "Marking scheme",
  deferredexams: "Deferred paper",
  deferredmarkingschemes: "Deferred scheme",
};
const subjects = Object.keys(archive) as Subject[];
const bySubject = Map.groupBy(bank, (q) => q.subject);
const href = (...parts: string[]) =>
  "#questions/" + parts.map(encodeURIComponent).join("/");
const pdf = (path: string) =>
  "https://www.examinations.ie/archive/" +
  path.split("/").map(encodeURIComponent).join("/");
const fold = (s: string) =>
  s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
const count = (n: number) => (n === 1 ? "1 question" : n + " questions");
function decode(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return "";
  }
}

function Filter({
  label,
  items,
  onChange,
}: {
  label: string;
  items: string[];
  onChange: (s: string) => void;
}) {
  return (
    <select aria-label={label} onChange={(e) => onChange(e.target.value)}>
      <option value="">{label}</option>
      {Array.from(new Set(items), (item) => (
        <option key={item}>{item}</option>
      ))}
    </select>
  );
}
function Search({
  label,
  onChange,
}: {
  label: string;
  onChange: (s: string) => void;
}) {
  return (
    <input
      type="search"
      placeholder={label}
      aria-label={label}
      onChange={(e) => onChange(fold(e.target.value))}
    />
  );
}
function Tile({
  url,
  badge,
  title,
  description,
}: {
  url: string;
  badge: string;
  title: string;
  description: string;
}) {
  return (
    <a className="tile" href={url}>
      <span className="badge" aria-hidden>
        {badge}
      </span>
      <div>
        <strong>{title}</strong>
        <small>{description}</small>
      </div>
    </a>
  );
}
const empty = (
  <p role="status">No matches. Try another search or clear a filter.</p>
);

function Subjects() {
  const [query, search] = useState("");
  const [practice, filter] = useState("");
  const matches = subjects.filter(
    (name) =>
      fold(name + (name === "Mathematics" ? " maths" : "")).includes(query) &&
      (!practice || bySubject.has(name)),
  );
  return (
    <>
      <div className="tools">
        <Search label="Search subjects" onChange={search} />
        <Filter
          label="All subjects"
          items={["With worked answers"]}
          onChange={filter}
        />
      </div>
      {!matches.length && empty}
      {[true, false].map((ready) => {
        const group = matches.filter((name) => bySubject.has(name) === ready);
        return (
          group.length > 0 && (
            <section key={String(ready)}>
              <h2>
                {ready ? "Practice by topic" : "Paper archive"} · {group.length}
              </h2>
              <div className="grid">
                {group.map((name) => {
                  const n = bySubject.get(name)?.length;
                  const files = archive[name].length;
                  return (
                    <Tile
                      key={name}
                      url={href(name)}
                      badge={name.slice(0, 2)}
                      title={name}
                      description={
                        (n ? count(n) + " · " : "") +
                        files +
                        (files === 1 ? " PDF" : " PDFs")
                      }
                    />
                  );
                })}
              </div>
            </section>
          )
        );
      })}
    </>
  );
}

function Papers({ subject }: { subject: Subject }) {
  const [year, setYear] = useState("");
  const [type, setType] = useState("");
  const [query, search] = useState("");
  const docs = archive[subject].map(([path, details]) => {
    const [dir, year] = path.split("/");
    return {
      path,
      year,
      type: types[dir as keyof typeof types],
      label: details.replace("(EV)", "· English").replace("(IV)", "· Irish"),
    };
  });
  const matches = docs.filter(
    (d) =>
      (!year || d.year === year) &&
      (!type || d.type === type) &&
      fold(d.label + " " + d.path).includes(query),
  );
  return (
    <>
      <div className="tools">
        <Filter
          label="All years"
          items={docs.map((d) => d.year)}
          onChange={setYear}
        />
        <Filter
          label="All documents"
          items={docs.map((d) => d.type)}
          onChange={setType}
        />
        <Search label="Level, language or paper" onChange={search} />
      </div>
      {!matches.length && empty}
      {matches.map((d) => (
        <a
          key={d.path}
          className="file"
          href={pdf(d.path)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <strong>{d.year}</strong>
          <div>
            {d.type}
            <small>{d.label}</small>
          </div>
        </a>
      ))}
    </>
  );
}

function Practice({ rows }: { rows: Question[] }) {
  const [year, setYear] = useState("");
  const [level, setLevel] = useState("");
  const [query, search] = useState("");
  const matches = rows.filter(
    (q) =>
      (!year || String(q.year) === year) &&
      (!level || q.level === level) &&
      fold(q.ref + " " + q.question).includes(query),
  );
  return (
    <>
      <div className="tools">
        <Filter
          label="All years"
          items={rows.map((q) => String(q.year))}
          onChange={setYear}
        />
        <Filter
          label="All levels"
          items={rows.map((q) => q.level)}
          onChange={setLevel}
        />
        <Search label="Search questions" onChange={search} />
      </div>
      {!matches.length && empty}
      {matches.map((q) => (
        <article key={[q.year, q.paper, q.ref, q.question].join(":")}>
          <div className="row">
            <span>
              {q.year} · {q.level} · {q.ref}
            </span>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={pdf(`exampapers/${q.year}/${q.paper}`) + "#page=" + q.page}
            >
              Paper · p. {q.page} ↗
            </a>
          </div>
          <h2 dir="auto">{q.question}</h2>
          <details>
            <summary>
              <span className="show">Show answer</span>
              <span className="hide">Hide answer</span>
            </summary>
            <div dir="auto" className="answer">
              {q.answer}
            </div>
            <strong>Why this works</strong>
            <p dir="auto">{q.why}</p>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={
                pdf(`markingschemes/${q.year}/${q.scheme}`) +
                "#page=" +
                q.schemePage
              }
            >
              Marking scheme · p. {q.schemePage} ↗
            </a>
          </details>
        </article>
      ))}
    </>
  );
}

export default function Questions({ route }: { route: string }) {
  const [, name, topic] = route.split("/").map(decode);
  const subject = subjects.find((s) => s === name);
  const rows = subject ? (bySubject.get(subject) ?? []) : [];
  const topics = Map.groupBy(rows, (q) => q.topic);
  const selected = topics.get(topic);
  const [query, search] = useState("");
  const visibleTopics = Array.from(topics.keys())
    .filter((t) => fold(t).includes(query))
    .sort();
  const papers = subject && (topic === "papers" || !rows.length);
  const title = !subject
    ? "Study by question"
    : papers
      ? "Papers & marking schemes"
      : selected
        ? topic
        : subject;
  useEffect(() => {
    document.title = title + " · LC Timer";
  }, [title]);
  return (
    <div className="question-browser">
      {subject && (
        <div className="crumbs">
          <a href="#questions">All subjects</a> /{" "}
          {rows.length && (papers || selected) ? (
            <a href={href(subject)}>{subject}</a>
          ) : (
            subject
          )}
        </div>
      )}
      <h1>{title}</h1>
      {!subject ? (
        <>
          <p>Pick a subject to practise a topic or open a past paper.</p>
          <Subjects />
        </>
      ) : papers ? (
        <>
          <p>
            {!rows.length && "No worked questions yet. "}Open an original PDF
            from the State Examinations Commission.
          </p>
          <Papers subject={subject} />
        </>
      ) : selected ? (
        <>
          <p>Try each question before revealing the answer and explanation.</p>
          <Practice rows={selected} />
        </>
      ) : (
        <>
          <p>Choose a topic to practise selected past questions.</p>
          <div className="tools">
            <Search label="Search topics" onChange={search} />
            <a href={href(subject, "papers")}>
              Browse all {archive[subject].length} PDFs →
            </a>
          </div>
          {!visibleTopics.length && empty}
          <div className="grid">
            {visibleTopics.map((t, i) => (
              <Tile
                key={t}
                url={href(subject, t)}
                badge={String(i + 1).padStart(2, "0")}
                title={t}
                description={count(topics.get(t)!.length)}
              />
            ))}
          </div>
        </>
      )}
      <footer>
        Past papers and marking schemes © State Examinations Commission · Index
        from <a href="https://examfinder.ie/">Exam Finder</a>. Practice
        questions are adapted and explanations are unofficial.
      </footer>
    </div>
  );
}
