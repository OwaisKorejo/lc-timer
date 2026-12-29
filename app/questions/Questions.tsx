"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { paperDocuments, paperSelection } from "./papers.mjs";
import { slug } from "../paths";
import Loading from "../Loading";
import archive from "./archive.json";
import catalogue from "./catalogue.json";
import { examOrder } from "./order.mjs";
import { matchesSitting, practiceKey, sourceFolder } from "./sitting.mjs";
import "./questions.css";

type Subject = keyof typeof archive;
type Part = (typeof import("./questions.json"))[number];
type Question = Pick<
  Part,
  "subject" | "level" | "year" | "paper" | "scheme" | "page" | "ref"
> & {
  section: string;
  pages: number[];
  schemePages: number[];
  sitting: "Main" | "Deferred";
  inserts?: { paper: string; pages: number[]; label: string }[];
  video?: string;
  insert?: string;
  extraScheme?: { file: string; page: number };
  parts: Pick<Part, "ref" | "topic" | "question" | "answer" | "why">[];
};
const subjects = Object.keys(archive) as Subject[];
const bySubject = new Map<string, (typeof catalogue)[keyof typeof catalogue]>(
  Object.entries(catalogue),
);
const href = (...parts: string[]) => "/questions/" + parts.map(slug).join("/");
const notesHref = (...parts: string[]) => "/notes/" + parts.map(slug).join("/");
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
    <Link prefetch={false} className="index-link" href={url}>
      <span>{title}</span>
      <small>{description}</small>
    </Link>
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
                  const n = bySubject.get(name)?.count;
                  const files = archive[name].length;
                  return (
                    <IndexLink
                      key={name}
                      url={n ? href(name) : "/papers/" + slug(name)}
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

function Picker({
  label,
  value,
  items,
}: {
  label: string;
  value: string;
  items: { name: string; url: string; keywords?: string }[];
}) {
  const [query, search] = useState("");
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const closeOutside = (event: Event) => {
      const picker = ref.current;
      if (
        picker?.open &&
        event.target instanceof Node &&
        !picker.contains(event.target)
      )
        picker.open = false;
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, []);
  if (!items.length)
    return (
      <label className="picker">
        <small>{label}</small>
        <select disabled aria-label={label}>
          <option>Choose a {label.toLowerCase()}</option>
        </select>
      </label>
    );
  const matches = items.filter(
    (item) =>
      !query || fold(item.name + " " + (item.keywords ?? "")).includes(query),
  );
  return (
    <details
      className="picker"
      ref={ref}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}
      onToggle={(event) => {
        if (event.currentTarget.open)
          event.currentTarget.querySelector("input")?.focus();
        else {
          search("");
          const input = event.currentTarget.querySelector("input");
          if (input) input.value = "";
        }
      }}
    >
      <summary>
        <small>{label}</small>
        <span>{value || "Choose a " + label.toLowerCase()}</span>
      </summary>
      <div className="picker-menu">
        <Search
          label={"Search " + label.toLowerCase() + "s"}
          onChange={search}
        />
        <div>
          {!matches.length && empty}
          {matches.map((item) => (
            <Link
              key={item.url}
              prefetch={false}
              href={item.url}
              aria-current={item.name === value ? "page" : undefined}
              onClick={() => {
                if (ref.current) ref.current.open = false;
              }}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </details>
  );
}

function SubjectPicker({
  subject,
  notes = false,
}: {
  subject: string;
  notes?: boolean;
}) {
  return (
    <Picker
      label="Subject"
      value={subject}
      items={subjects
        .filter((s) => !notes || bySubject.has(s))
        .map((name) => ({
          name,
          url: notes ? notesHref(name) : "/papers/" + slug(name),
          keywords: name === "Mathematics" ? "maths" : "",
        }))}
    />
  );
}

function PaperFinder({ subject }: { subject?: Subject }) {
  return (
    <div className="question-browser">
      <p className="exam-name">Leaving Cert</p>
      <h1>past paper finder</h1>
      <Papers subject={subject} />
      <footer>
        Past papers and marking schemes © State Examinations Commission · Index
        from <a href="https://examfinder.ie/">Exam Finder</a>
      </footer>
    </div>
  );
}

function PaperFilter({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label>
      <small>{label}</small>
      <select
        aria-label={label}
        value={value}
        disabled={!options.length}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Choose a {label.toLowerCase()}</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

function Papers({ subject }: { subject?: Subject }) {
  const [year, setYear] = useState("");
  const [level, setLevel] = useState("");
  const [language, setLanguage] = useState("");
  const selection = paperSelection(
    paperDocuments(subject ? archive[subject] : []),
    year,
    level,
    language,
  );
  return (
    <>
      <div className="finder">
        <SubjectPicker subject={subject ?? ""} />
        <PaperFilter
          label="Year"
          options={selection.years}
          value={selection.year}
          onChange={(value) => {
            setYear(value);
            setLevel("");
            setLanguage("");
          }}
        />
        <PaperFilter
          label="Level"
          options={selection.levels}
          value={selection.level}
          onChange={(value) => {
            setLevel(value);
            setLanguage("");
          }}
        />
        <PaperFilter
          label="Language"
          options={selection.languages}
          value={selection.language}
          onChange={setLanguage}
        />
      </div>
      {[false, true].map((deferred) => {
        const sitting = selection.matches.filter(
          (d) => d.deferred === deferred,
        );
        if (!sitting.length) return null;
        return (
          <section className="sitting" key={String(deferred)}>
            {deferred && <h2>Deferred sitting</h2>}
            <div className="document-pair">
              {[false, true].map((scheme) => {
                const files = sitting.filter((d) => d.scheme === scheme);
                const kind = scheme ? "Marking scheme" : "Exam paper";
                return (
                  <div key={kind}>
                    <h3>{kind}</h3>
                    {!files.length && <small>Not listed</small>}
                    {files.map((file) => {
                      const title = file.label || subject;
                      const duplicate = files.some(
                        (other) =>
                          other !== file &&
                          other.label === file.label &&
                          other.language === file.language,
                      );
                      return (
                        <a
                          key={file.path}
                          href={pdf(file.path)}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>{title} ↗</span>
                          <small>
                            {file.year} {file.level} · {file.language}
                          </small>
                          {duplicate && <small>{file.filename}</small>}
                        </a>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </>
  );
}
function paperLabel(q: Question) {
  const path = `${sourceFolder(q)}/${q.year}/${q.paper}`;
  const details = archive[q.subject as Subject].find(
    ([file]) => file === path,
  )?.[1];
  const label = details?.split(" / ")[0];
  if (!label || label.includes("Level")) return "paper";
  return label.replace("Paper One", "Paper 1").replace("Paper Two", "Paper 2");
}

async function pagePNG(image: HTMLImageElement) {
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas unavailable");
  context.drawImage(image, 0, 0);
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("PNG unavailable"))),
      "image/png",
    ),
  );
}

function SourceImage({
  q,
  scheme = false,
  caption,
  page,
  filename,
}: {
  q: Question;
  scheme?: boolean;
  caption?: string;
  page: number;
  filename: string;
}) {
  const image = useRef<HTMLImageElement>(null);
  const [status, setStatus] = useState<
    "idle" | "copying" | "copied" | "failed"
  >("idle");
  useEffect(() => {
    if (status !== "copied") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [status]);
  const [failed, setFailed] = useState(false);
  const file = filename.replace(/\.pdf$/i, "");
  const folder = sourceFolder(q, scheme);
  const src = `/papers/${folder}/${q.year}/${encodeURIComponent(file)}/${page}.webp`;
  const label = scheme ? "marking scheme" : (caption ?? "question");
  async function copy() {
    if (!image.current) return;
    setStatus("copying");
    try {
      if (!navigator.clipboard?.write || typeof ClipboardItem === "undefined")
        throw new Error("Clipboard unavailable");
      // WebKit needs write() during the tap, before PNG encoding finishes.
      await navigator.clipboard.write([
        new ClipboardItem({
          "image/png": pagePNG(image.current),
        }),
      ]);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }
  return (
    <div className="source">
      <div className="row">
        <a
          className="source-pdf"
          target="_blank"
          rel="noopener noreferrer"
          title={`Open ${label} PDF, page ${page}`}
          href={pdf(`${folder}/${q.year}/${filename}`) + "#page=" + page}
        >
          {!scheme && filename === q.paper && page === q.pages[0] ? (
            <h2>
              {q.year}
              {q.sitting === "Deferred" && " Deferred"} {q.level}{" "}
              {q.ref.replaceAll(" · ", " ")}
            </h2>
          ) : scheme ? (
            "marking scheme"
          ) : (
            (caption ??
            (filename === q.insert ? (
              "reading passage"
            ) : (
              <span aria-label={`Open PDF page ${page}`}>↗</span>
            )))
          )}
        </a>
      </div>
      {failed ? (
        <p role="status">Image unavailable. Open the PDF above.</p>
      ) : (
        <>
          <a
            className="source-image"
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enlarge ${label} for ${q.ref}, page ${page}`}
          >
            <img
              ref={image}
              loading="lazy"
              decoding="async"
              src={src}
              alt={`${q.year} ${q.sitting} ${q.subject} ${q.level} ${q.ref} — ${label} page ${page}`}
              onError={() => setFailed(true)}
            />
          </a>
          <button
            className="copy-image"
            type="button"
            onClick={copy}
            disabled={status === "copying"}
            title={`Copy ${label} image`}
            aria-label={`Copy ${label} image for ${q.ref}, page ${page}`}
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              width="19"
              height="19"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {status === "copied" ? (
                <path d="M4 12l5 5L20 6" />
              ) : (
                <>
                  <rect x="8" y="8" width="12" height="13" rx="2" />
                  <path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1h1" />
                </>
              )}
            </svg>
          </button>
          <span
            role="status"
            className={status === "failed" ? "copy-warning" : "sr-only"}
          >
            {status === "failed"
              ? "Couldn’t copy. Open the image, then touch and hold to copy it."
              : status === "copied"
                ? "Image copied"
                : ""}
          </span>
        </>
      )}
    </div>
  );
}

function SolutionLink({ q }: { q: Question }) {
  const paper = paperLabel(q);
  const query = [
    "Leaving Cert",
    q.year,
    q.sitting === "Deferred" && "Deferred",
    q.level,
    q.subject === "Mathematics" ? "Maths" : q.subject,
    paper !== "paper" && paper,
    q.ref,
  ]
    .filter(Boolean)
    .join(" ");
  const url = q.video
    ? `https://www.youtube.com/watch?v=${q.video}`
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  return (
    <a
      className="solution-link"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg viewBox="0 0 20 16" width="18" height="15" aria-hidden="true">
        <rect
          x="1"
          y="1"
          width="18"
          height="14"
          rx="4"
          fill="none"
          stroke="currentColor"
        />
        <path d="M8 5v6l5-3z" fill="currentColor" />
      </svg>
      {q.video ? "Watch Studyclix solution on YouTube" : "Search YouTube"} ↗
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
          <SolutionLink q={q} />
          {q.schemePages.map((page) => (
            <SourceImage
              key={page}
              q={q}
              scheme
              page={page}
              filename={q.scheme}
            />
          ))}
          {q.extraScheme && (
            <SourceImage
              q={q}
              scheme
              page={q.extraScheme.page}
              filename={q.extraScheme.file}
            />
          )}
          {q.parts.map((part) => (
            <div className="worked-part" key={part.ref}>
              {q.parts.length > 1 && <strong>{part.ref}</strong>}
              <div className="answer" dir="auto">
                {part.answer}
              </div>
              <strong>why this works</strong>
              <p dir="auto">{part.why}</p>
            </div>
          ))}
        </>
      )}
    </details>
  );
}

function Supplements({ q }: { q: Question }) {
  if (q.sitting === "Deferred")
    return (
      q.inserts?.flatMap((insert) =>
        insert.pages.map((page) => (
          <SourceImage
            key={insert.paper + ":" + page}
            q={q}
            page={page}
            filename={insert.paper}
            caption={insert.label}
          />
        )),
      ) ?? null
    );
  if (!["Geography", "Classical Studies", "Art"].includes(q.subject))
    return null;
  const supplements = archive[q.subject as Subject].filter(
    ([file, label]) =>
      file.startsWith(`exampapers/${q.year}/`) &&
      !/IV\.pdf$/i.test(file) &&
      (label.includes(q.level) || !/Higher|Ordinary/.test(label)) &&
      (/Map|Source Paper|Illustration/.test(label) ||
        /LC008GLP0004BV/.test(file)),
  );
  if (!supplements.length) return null;
  return (
    <div className="supplements">
      {supplements.map(([file, label]) => (
        <a
          key={file}
          href={pdf(file)}
          target="_blank"
          rel="noopener noreferrer"
        >
          {label.split(" / ")[0] || "Illustrations"} ↗
        </a>
      ))}
    </div>
  );
}

function Practice({
  rows,
  allTopics,
}: {
  rows: Question[];
  allTopics: boolean;
}) {
  const [sitting, setSitting] = useState("");
  const [oldest, setOldest] = useState(false);
  const [limit, setLimit] = useState(12);
  const [year, setYear] = useState("");
  const [level, setLevel] = useState("");
  const [query, search] = useState("");
  const matches = rows
    .filter(
      (q) =>
        matchesSitting(q, sitting) &&
        (!year || String(q.year) === year) &&
        (!level || q.level === level) &&
        (!query ||
          fold(
            [
              q.section,
              paperLabel(q),
              q.ref,
              ...q.parts.flatMap((part) => [
                part.ref,
                part.topic,
                part.question,
              ]),
            ].join(" "),
          ).includes(query)),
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
        {rows.some((q) => q.sitting === "Deferred") && (
          <Filter
            label="All sittings"
            items={["Main", "Deferred"]}
            onChange={setSitting}
          />
        )}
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
        <article key={practiceKey(q)}>
          {allTopics && (
            <Link
              prefetch={false}
              className="topic-link"
              href={href(q.subject, q.section)}
            >
              {q.section}
            </Link>
          )}
          {q.parts.map((part) => (
            <p key={part.ref} className="sr-only" dir="auto">
              {part.ref}: {part.question}
            </p>
          ))}
          <Supplements q={q} />
          {q.insert && <SourceImage q={q} page={1} filename={q.insert} />}
          {q.pages.map((page) => (
            <SourceImage key={page} q={q} page={page} filename={q.paper} />
          ))}
          <Answer q={q} />
        </article>
      ))}
      {matches.length > limit && (
        <button
          type="button"
          className="more"
          onClick={() => setLimit(limit + 12)}
        >
          show more ({limit} of {matches.length})
        </button>
      )}
    </>
  );
}

export default function Questions({ route }: { route: string }) {
  const [section, name, topic] = route.split("/").map(decode);
  if (section === "notes") return <Notes name={name} topic={topic} />;
  if (section === "papers")
    return <PaperFinder subject={subjects.find((s) => s === name)} />;
  return <Topics name={name} topic={topic} />;
}

const englishOrder = [
  "Reading Comprehension",
  "Composition",
  "Single Text",
  "Comparative Study",
  "Unseen Poetry",
  "Prescribed Poetry",
];

function useBundle<T>(file?: string) {
  const [data, setData] = useState<T>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!file) return;
    const controller = new AbortController();
    fetch(`/practice/${file}.json`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw Error("Missing subject");
        return response.json();
      })
      .then(setData)
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [file]);
  return { data, failed };
}

function Retry({ label }: { label: string }) {
  return (
    <p role="alert">
      Couldn’t load the {label}.{" "}
      <button onClick={() => location.reload()}>Try again</button>
    </p>
  );
}

function SectionQuestions({
  file,
  section,
}: {
  file: string;
  section: string;
}) {
  const { data, failed } = useBundle<Question[]>(file);
  if (failed) return <Retry label="questions" />;
  if (!data) return <Loading>Loading questions…</Loading>;
  const allTopics = section === "all";
  return (
    <Practice
      rows={allTopics ? data : data.filter((q) => q.section === section)}
      allTopics={allTopics}
    />
  );
}

function topicOrder(subject: string, a: string, b: string) {
  return subject === "English"
    ? englishOrder.indexOf(a) - englishOrder.indexOf(b)
    : a.localeCompare(b, "en-IE", { numeric: true });
}

type Note = { heading: string; points: string[] };

// Notes mark key terms as **term**.
function Point({ text }: { text: string }) {
  return (
    <li dir="auto">
      {text
        .split(/\*\*(.+?)\*\*/)
        .map((piece, i) => (i % 2 ? <strong key={i}>{piece}</strong> : piece))}
    </li>
  );
}

function Notes({ name = "", topic }: { name: string; topic: string }) {
  const subject = bySubject.get(name);
  const { data, failed } = useBundle<Record<string, Note[]>>(
    subject && subject.file + ".notes",
  );
  const sections = [...(subject?.sections ?? [])].sort((a, b) =>
    topicOrder(name, a.name, b.name),
  );
  const index = sections.findIndex((t) => t.name === topic);
  const current = sections[index];
  return (
    <div className="question-browser">
      <p className="exam-name">Leaving Cert</p>
      <h1>revision notes</h1>
      <div className="finder notes-finder">
        <SubjectPicker subject={name} notes />
        <Picker
          label="Topic"
          value={current?.name ?? ""}
          items={sections.map((t) => ({
            name: t.name,
            url: notesHref(name, t.name),
            keywords: [
              ...t.tags,
              ...(data?.[t.name] ?? []).flatMap((n) => [
                n.heading,
                ...n.points,
              ]),
            ].join(" "),
          }))}
        />
      </div>
      {!current ? null : failed ? (
        <Retry label="notes" />
      ) : !data ? (
        <Loading>Loading notes…</Loading>
      ) : (
        <div className="revision">
          {data[current.name].map((note) => (
            <section key={note.heading}>
              {note.heading && <h2>{note.heading}</h2>}
              <ul>
                {note.points.map((point) => (
                  <Point key={point} text={point} />
                ))}
              </ul>
            </section>
          ))}
          <Link
            prefetch={false}
            className="practice-topic"
            href={href(name, current.name)}
          >
            Practice questions ↗
          </Link>
          <nav className="row" aria-label="More notes">
            {index > 0 && (
              <Link
                prefetch={false}
                href={notesHref(name, sections[index - 1].name)}
              >
                ← {sections[index - 1].name}
              </Link>
            )}
            {index + 1 < sections.length && (
              <Link
                prefetch={false}
                href={notesHref(name, sections[index + 1].name)}
              >
                {sections[index + 1].name} →
              </Link>
            )}
          </nav>
        </div>
      )}
    </div>
  );
}

function Topics({ name, topic }: { name: string; topic: string }) {
  const subject = subjects.find((s) => s === name);
  const data = bySubject.get(name);
  const topics = data?.sections ?? [];
  const allTopics = topic === "all" && !!data;
  const selected = allTopics
    ? "all"
    : (topics.find((t) => t.name === topic)?.name ??
      topics.find((t) => t.tags.includes(topic))?.name);
  const [query, search] = useState("");
  const visibleTopics = topics
    .filter(
      (t) =>
        !query ||
        fold(t.name).includes(query) ||
        t.tags.some((tag) => fold(tag).includes(query)),
    )
    .sort((a, b) => topicOrder(name, a.name, b.name));
  const papers = subject && (topic === "papers" || !data);
  const title = !subject
    ? "Study by question"
    : papers
      ? "Papers & marking schemes"
      : selected
        ? allTopics
          ? "All questions"
          : selected
        : subject;

  return (
    <div className="question-browser">
      {subject && (
        <div className="crumbs">
          <Link prefetch={false} href="/questions">
            all subjects
          </Link>
          {(papers || selected) && (
            <>
              {" "}
              /{" "}
              {data ? (
                <Link prefetch={false} href={href(subject)}>
                  {subject}
                </Link>
              ) : (
                subject
              )}
            </>
          )}
          {selected && !allTopics && (
            <>
              {" "}
              /{" "}
              <Link prefetch={false} href={notesHref(subject, selected)}>
                topic notes
              </Link>
            </>
          )}
        </div>
      )}
      {!subject && <p className="exam-name">Leaving Cert</p>}
      <h1>{title}</h1>
      {!subject ? (
        <Subjects />
      ) : papers ? (
        <>
          {!data && <p>No worked questions yet.</p>}
          <Papers subject={subject} />
        </>
      ) : selected && data ? (
        <SectionQuestions file={data.file} section={selected} />
      ) : (
        <>
          <div className="tools">
            <Search label="Search topics" onChange={search} />
            <Link prefetch={false} href={href(subject, "all")}>
              all questions
            </Link>
            <Link prefetch={false} href={notesHref(subject)}>
              notes
            </Link>
            <Link prefetch={false} href={"/papers/" + slug(subject)}>
              papers &amp; marking schemes
            </Link>
          </div>
          {!visibleTopics.length && empty}
          <div className="index-list">
            {visibleTopics.map((t) => (
              <IndexLink
                key={t.name}
                url={href(subject, t.name)}
                title={t.name}
                description={count(t.count)}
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
