"use client";

import { useEffect, useState, useRef } from "react";
import archive from "./archive.json";
import catalogue from "./catalogue.json";
import { examOrder } from "./order.mjs";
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
  insert?: string;
  extraScheme?: { file: string; page: number };
  parts: Pick<Part, "ref" | "topic" | "question" | "answer" | "why">[];
};
const types = {
  exampapers: "Exam paper",
  markingschemes: "Marking scheme",
  deferredexams: "Deferred paper",
  deferredmarkingschemes: "Deferred scheme",
};
const subjects = Object.keys(archive) as Subject[];
const bySubject = new Map<
  string,
  (typeof catalogue)[keyof typeof catalogue] & { notes: string[] }
>(Object.entries(catalogue));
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
                  const n = bySubject.get(name)?.count;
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

function PaperFinder({ subject }: { subject?: Subject }) {
  useEffect(() => {
    document.title = "Past paper finder · studyfree";
  }, []);
  return (
    <div className="question-browser">
      <h1>past paper finder</h1>
      <div className="finder-subject">
        <select
          aria-label="Subject"
          value={subject ?? ""}
          onChange={(event) => {
            window.location.hash =
              "papers/" + encodeURIComponent(event.target.value);
          }}
        >
          <option value="">choose a subject</option>
          {subjects.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </div>
      {subject ? <Papers subject={subject} /> : <PaperSubjects />}
      <footer>
        Past papers and marking schemes © State Examinations Commission · Index
        from <a href="https://examfinder.ie/">Exam Finder</a>
      </footer>
    </div>
  );
}

function PaperSubjects() {
  const [query, search] = useState("");
  const names = subjects.filter((name) =>
    fold(name + (name === "Mathematics" ? " maths" : "")).includes(query),
  );
  return (
    <>
      <div className="tools">
        <Search label="Search subjects" onChange={search} />
      </div>
      {!names.length && empty}
      <div className="index-list">
        {names.map((name) => (
          <IndexLink
            key={name}
            title={name}
            url={"#papers/" + encodeURIComponent(name)}
            description={
              archive[name].length === 1
                ? "1 PDF"
                : archive[name].length + " PDFs"
            }
          />
        ))}
      </div>
    </>
  );
}

function Papers({ subject }: { subject: Subject }) {
  const [level, setLevel] = useState("");
  const [language, setLanguage] = useState("");
  const [year, setYear] = useState("");
  const [type, setType] = useState("");
  const [query, search] = useState("");
  const docs = archive[subject].map(([path, details]) => {
    const [dir, year] = path.split("/");
    return {
      path,
      year,
      type: types[dir as keyof typeof types],
      level:
        details.match(/(Higher|Ordinary|Foundation|Common) Level/)?.[1] ??
        "Other",
      language: details.includes("(EV)")
        ? "English"
        : details.includes("(IV)")
          ? "Irish"
          : details.includes("(BV)")
            ? "Bilingual"
            : "Other",
      label: details
        .replace("(EV)", "· English")
        .replace("(IV)", "· Irish")
        .replace("(BV)", "· Bilingual"),
    };
  });
  const matches = docs.filter(
    (d) =>
      (!year || d.year === year) &&
      (!type || d.type === type) &&
      (!level || d.level === level) &&
      (!language || d.language === language) &&
      fold(d.label + " " + d.path).includes(query),
  );
  return (
    <>
      <div className="tools paper-filters">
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
        <Filter
          label="All levels"
          items={docs.map((d) => d.level)}
          onChange={setLevel}
        />
        <Filter
          label="All languages"
          items={docs.map((d) => d.language)}
          onChange={setLanguage}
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
  page,
  filename,
}: {
  q: Question;
  scheme?: boolean;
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
  const folder = scheme ? "markingschemes" : "exampapers";
  const src = `/papers/${folder}/${q.year}/${encodeURIComponent(file)}/${page}.webp`;
  const label = scheme ? "marking scheme" : "question";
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
        <span>
          {scheme
            ? label
            : filename === q.insert
              ? "reading passage"
              : paperLabel(q)}
        </span>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href={pdf(`${folder}/${q.year}/${filename}`) + "#page=" + page}
        >
          p. {page} ↗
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
              alt={`${q.year} ${q.subject} ${q.level} ${q.ref} — ${label} page ${page}`}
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
  const [oldest, setOldest] = useState(false);
  const [limit, setLimit] = useState(12);
  const [year, setYear] = useState("");
  const [level, setLevel] = useState("");
  const [query, search] = useState("");
  const matches = rows
    .filter(
      (q) =>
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
        <article key={[q.year, q.paper, q.section, q.ref].join(":")}>
          <h2 className="row">
            {q.year} · {q.level} · {q.ref}
          </h2>
          {allTopics && (
            <a className="topic-link" href={href(q.subject, q.section)}>
              {q.section}
            </a>
          )}
          {q.parts.length > 1 && q.subject !== "Accounting" && (
            <p className="part-list">
              {q.parts.map((part) => part.ref).join(" · ")}
            </p>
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
  if (section === "papers")
    return <PaperFinder subject={subjects.find((s) => s === name)} />;
  if (section === "notes") return <Notes name={name} topic={topic} />;
  return <Topics name={name} topic={topic} />;
}

type Note = { heading: string; points: string[] };
const notesHref = (...parts: string[]) =>
  "#notes/" + parts.map(encodeURIComponent).join("/");
const noted = [...bySubject].filter(([, data]) => data.notes.length);
const topicCount = (n: number) => (n === 1 ? "1 topic" : n + " topics");

// Notes mark key terms as **term**.
function Point({ text }: { text: string }) {
  return (
    <li dir="auto">
      {text
        .split(/\*\*(.+?)\*\*/)
        .map((piece, i) =>
          i % 2 ? <strong key={i}>{piece}</strong> : piece,
        )}
    </li>
  );
}

function NoteSheet({ file, topic }: { file: string; topic: string }) {
  const [notes, setNotes] = useState<Record<string, Note[]>>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch(`/notes/${file}.json`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw Error("Missing notes");
        return response.json();
      })
      .then(setNotes)
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [file]);
  if (failed)
    return (
      <p role="alert">
        Couldn’t load the notes.{" "}
        <button onClick={() => location.reload()}>Try again</button>
      </p>
    );
  if (!notes) return <p role="status">Loading notes…</p>;
  return (
    <div className="notes">
      {notes[topic]?.map((note) => (
        <section key={note.heading}>
          <h2>{note.heading}</h2>
          <ul>
            {note.points.map((point) => (
              <Point key={point} text={point} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Notes({ name, topic }: { name: string; topic: string }) {
  const subject = noted.find(([s]) => s === name);
  const [, data] = subject ?? [];
  const topics = data
    ? [...data.notes].sort((a, b) =>
        name === "English"
          ? englishOrder.indexOf(a) - englishOrder.indexOf(b)
          : a.localeCompare(b, "en-IE", { numeric: true }),
      )
    : [];
  const selected = topics.find((t) => t === topic);
  const next = selected && topics[topics.indexOf(selected) + 1];
  const [query, search] = useState("");
  const title = selected ?? (subject ? name : "notes");
  useEffect(() => {
    document.title = (selected ? `${title} notes` : title) + " · studyfree";
  }, [selected, title]);
  return (
    <div className="question-browser">
      {subject && (
        <div className="crumbs">
          <a href="#notes">all notes</a>
          {selected && (
            <>
              {" "}
              / <a href={notesHref(name)}>{name}</a>
            </>
          )}
        </div>
      )}
      <h1>{title}</h1>
      {!subject ? (
        <>
          <div className="tools">
            <Search label="Search subjects" onChange={search} />
          </div>
          <div className="index-list">
            {noted
              .filter(([s]) =>
                fold(s + (s === "Mathematics" ? " maths" : "")).includes(query),
              )
              .map(([s, d]) => (
                <IndexLink
                  key={s}
                  url={notesHref(s)}
                  title={s}
                  description={topicCount(d.notes.length)}
                />
              ))}
          </div>
        </>
      ) : selected && data ? (
        <>
          <NoteSheet file={data.file} topic={selected} />
          <div className="tools note-links">
            <a href={href(name, selected)}>practise questions</a>
            {next && <a href={notesHref(name, next)}>next: {next}</a>}
          </div>
        </>
      ) : (
        <>
          <div className="tools">
            <Search label="Search topics" onChange={search} />
            <a href={href(name)}>questions</a>
          </div>
          {!topics.some((t) => fold(t).includes(query)) && empty}
          <div className="index-list">
            {topics
              .filter((t) => fold(t).includes(query))
              .map((t) => (
                <IndexLink
                  key={t}
                  url={notesHref(name, t)}
                  title={t}
                  description="notes"
                />
              ))}
          </div>
        </>
      )}
      <footer>
        Simplified revision notes condensed from past exam questions and
        marking schemes. Unofficial: check details against your textbook.
      </footer>
    </div>
  );
}

const englishOrder = [
  "Reading Comprehension",
  "Composition",
  "Single Text",
  "Comparative Study",
  "Unseen Poetry",
  "Prescribed Poetry",
];

function SectionQuestions({
  file,
  section,
}: {
  file: string;
  section: string;
}) {
  const [rows, setRows] = useState<Question[]>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch(`/practice/${file}.json`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw Error("Missing subject");
        return response.json();
      })
      .then((questions: Question[]) =>
        setRows(
          section === "all"
            ? questions
            : questions.filter((q) => q.section === section),
        ),
      )
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [file, section]);
  if (failed)
    return (
      <p role="alert">
        Couldn’t load the questions.{" "}
        <button onClick={() => location.reload()}>Try again</button>
      </p>
    );
  if (!rows) return <p role="status">Loading questions…</p>;
  return <Practice rows={rows} allTopics={section === "all"} />;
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
    .sort((a, b) =>
      subject === "English"
        ? englishOrder.indexOf(a.name) - englishOrder.indexOf(b.name)
        : a.name.localeCompare(b.name, "en-IE", { numeric: true }),
    );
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
  useEffect(() => {
    document.title = title + " · studyfree";
  }, [title]);
  return (
    <div className="question-browser">
      {subject && (
        <div className="crumbs">
          <a href="#questions">all subjects</a>
          {(papers || selected) && (
            <> / {data ? <a href={href(subject)}>{subject}</a> : subject}</>
          )}
        </div>
      )}
      <h1>{title}</h1>
      {!subject ? (
        <Subjects />
      ) : papers ? (
        <>
          {!data && <p>No worked questions yet.</p>}
          <Papers subject={subject} />
        </>
      ) : selected && data ? (
        <>
          {data.notes.includes(selected) && (
            <a className="topic-link" href={notesHref(subject, selected)}>
              read the notes
            </a>
          )}
          <SectionQuestions file={data.file} section={selected} />
        </>
      ) : (
        <>
          <div className="tools">
            <Search label="Search topics" onChange={search} />
            <a href={href(subject, "all")}>all questions</a>
            {data?.notes.length ? (
              <a href={notesHref(subject)}>notes</a>
            ) : null}
            <a href={"#papers/" + encodeURIComponent(subject)}>
              papers &amp; marking schemes
            </a>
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
