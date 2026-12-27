"use client";

import { useEffect, useState } from "react";
import archive from "./archive.json";
import bank from "./questions.json";
import regions from "./regions.json";
import { examOrder } from "./order.mjs";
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
    <label className="search">
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        aria-hidden
      >
        <circle cx="6.6" cy="6.6" r="5" />
        <path d="m10.3 10.3 4 4" />
      </svg>
      <input
        type="search"
        placeholder={label}
        aria-label={label}
        onChange={(e) => onChange(fold(e.target.value))}
      />
    </label>
  );
}
function IndexLink({
  url,
  title,
  description,
}: {
  url: string;
  title: string;
  description: string;
}) {
  return (
    <a className="index-link" href={url}>
      <span>{title}</span>
      <small>{description}</small>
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
              {!ready && <h2>archive only</h2>}
              <div className="index-list">
                {group.map((name) => {
                  const n = bySubject.get(name)?.length;
                  const files = archive[name].length;
                  return (
                    <IndexLink
                      key={name}
                      url={href(name)}
                      title={name}
                      description={
                        n ? count(n) : files + (files === 1 ? " PDF" : " PDFs")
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
          <span>{d.year}</span>
          <div>
            {d.type}
            <small>{d.label}</small>
          </div>
        </a>
      ))}
    </>
  );
}

function paperLabel(q: Question) {
  const path = `exampapers/${q.year}/${q.paper}`;
  const details = archive[q.subject as Subject].find(
    ([file]) => file === path,
  )?.[1];
  const label = details?.split(" / ")[0];
  if (!label || label.includes("Level")) return "paper";
  return label.replace("Paper One", "Paper 1").replace("Paper Two", "Paper 2");
}

const crops: Record<string, number[][]> = regions;

function SourceImage({ q, scheme = false }: { q: Question; scheme?: boolean }) {
  const [failed, setFailed] = useState(false);
  const [width, height, top, bottom] =
    crops[`${q.year}/${q.paper}/${q.ref}`][scheme ? 1 : 0];
  const file = (scheme ? q.scheme : q.paper).replace(/\.pdf$/i, "");
  const page = scheme ? q.schemePage : q.page;
  const folder = scheme ? "markingschemes" : "exampapers";
  const src = `/papers/${folder}/${q.year}/${encodeURIComponent(file)}/${page}.webp`;
  const label = scheme ? "marking scheme" : "question";
  if (failed)
    return (
      <p role="status">
        Image unavailable. Open the {label} PDF for page {page}.
      </p>
    );
  return (
    <a
      className="source-image"
      href={src}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Enlarge ${label} for ${q.ref}, page ${page}`}
      style={{ aspectRatio: `${width} / ${bottom - top}` }}
    >
      <img
        loading="lazy"
        decoding="async"
        src={src}
        width={width}
        height={height}
        style={{ top: `${(-100 * top) / (bottom - top)}%` }}
        alt={`${q.year} ${q.subject} ${q.level} ${q.ref} — ${label} page ${page}`}
        onError={() => setFailed(true)}
      />
    </a>
  );
}

function Answer({ q }: { q: Question }) {
  const [open, setOpen] = useState(false);
  return (
    <details onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary>
        <span className="show">show answer</span>
        <span className="hide">hide answer</span>
      </summary>
      {open && (
        <>
          <div className="row">
            <span>marking scheme</span>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={
                pdf(`markingschemes/${q.year}/${q.scheme}`) +
                "#page=" +
                q.schemePage
              }
            >
              p. {q.schemePage} ↗
            </a>
          </div>
          <SourceImage q={q} scheme />
          <div className="answer" dir="auto">
            {q.answer}
          </div>
          <strong>why this works</strong>
          <p dir="auto">{q.why}</p>
        </>
      )}
    </details>
  );
}

function Practice({
  rows,
  allTopics,
}: {
  rows: Question[];
  allTopics: boolean;
}) {
  const [oldest, setOldest] = useState(false);
  const [limit, setLimit] = useState(40);
  const [year, setYear] = useState("");
  const [level, setLevel] = useState("");
  const [query, search] = useState("");
  const matches = rows
    .filter(
      (q) =>
        (!year || String(q.year) === year) &&
        (!level || q.level === level) &&
        fold([q.topic, paperLabel(q), q.ref, q.question].join(" ")).includes(
          query,
        ),
    )
    .sort(examOrder(oldest));
  return (
    <>
      <div className="tools">
        <Filter
          label="All years"
          items={rows
            .map((q) => String(q.year))
            .sort()
            .reverse()}
          onChange={setYear}
        />
        <Filter
          label="All levels"
          items={rows.map((q) => q.level)}
          onChange={setLevel}
        />
        <Search label="Search questions" onChange={search} />
        <select
          aria-label="Sort by year"
          onChange={(event) => setOldest(event.target.value === "oldest")}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>
      {!matches.length && empty}
      {matches.slice(0, limit).map((q) => (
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
              {paperLabel(q)} · p. {q.page} ↗
            </a>
          </div>
          {allTopics && (
            <a className="topic-link" href={href(q.subject, q.topic)}>
              {q.topic}
            </a>
          )}
          <h2 className="sr-only" dir="auto">
            {q.question}
          </h2>
          <SourceImage q={q} />
          <Answer q={q} />
        </article>
      ))}
      {matches.length > limit && (
        <button
          type="button"
          className="more"
          onClick={() => setLimit(limit + 40)}
        >
          show more ({limit} of {matches.length})
        </button>
      )}
    </>
  );
}

export default function Questions({ route }: { route: string }) {
  const [, name, topic] = route.split("/").map(decode);
  const subject = subjects.find((s) => s === name);
  const rows = subject ? (bySubject.get(subject) ?? []) : [];
  const topics = Map.groupBy(rows, (q) => q.topic);
  const allTopics = topic === "all" && rows.length > 0;
  const selected = allTopics ? rows : topics.get(topic);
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
        ? allTopics
          ? "All questions"
          : topic
        : subject;
  useEffect(() => {
    document.title = title + " · LC Timer";
  }, [title]);
  return (
    <div className="question-browser">
      {subject && (
        <div className="crumbs">
          <a href="#questions">all subjects</a>
          {(papers || selected) && (
            <>
              {" "}
              / {rows.length ? <a href={href(subject)}>{subject}</a> : subject}
            </>
          )}
        </div>
      )}
      <h1>{title}</h1>
      {!subject ? (
        <Subjects />
      ) : papers ? (
        <>
          {!rows.length && <p>No worked questions yet.</p>}
          <Papers subject={subject} />
        </>
      ) : selected ? (
        <Practice rows={selected} allTopics={allTopics} />
      ) : (
        <>
          <div className="tools">
            <Search label="Search topics" onChange={search} />
            <a href={href(subject, "all")}>all questions</a>
            <a href={href(subject, "papers")}>papers &amp; marking schemes</a>
          </div>
          {!visibleTopics.length && empty}
          <div className="index-list">
            {visibleTopics.map((t) => (
              <IndexLink
                key={t}
                url={href(subject, t)}
                title={t}
                description={count(topics.get(t)!.length)}
              />
            ))}
          </div>
        </>
      )}
      <footer>
        Past papers and marking schemes © State Examinations Commission · Index
        from <a href="https://examfinder.ie/">Exam Finder</a>. Open an image to
        enlarge it. Answers and explanations below each scheme are unofficial.
      </footer>
    </div>
  );
}
