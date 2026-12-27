import { pathFor } from "./paths";
import type { Metadata } from "next";
import archive from "./questions/archive.json";
import catalogue from "./questions/catalogue.json";

export const origin = "https://lc-timer.vercel.app";
const pages = {
  home: [
    "Free Leaving Cert Revision",
    "Study for the Irish Leaving Cert with free past papers, marking schemes, questions by topic, revision notes and a focus timer.",
  ],
  questions: [
    "Leaving Cert Questions by Topic",
    "Practise Leaving Cert exam questions by subject and topic with original paper pages, worked answers and marking schemes.",
  ],
  papers: [
    "Leaving Cert Past Papers & Marking Schemes",
    "Find Leaving Cert past papers and marking schemes by subject, year, level and language.",
  ],
  notes: [
    "Leaving Cert Revision Notes",
    "Browse short Leaving Cert topic summaries, examples and key points, then try related past exam questions.",
  ],
  study: [
    "Leaving Cert Study Timer",
    "Set a free focus timer with breaks for your Leaving Cert revision.",
  ],
  countdown: [
    "Leaving Cert 2027 Countdown",
    "See the time remaining until the first written Leaving Cert exam in June 2027.",
  ],
};

export function routes() {
  const paths = Object.keys(pages)
    .filter((k) => k !== "home")
    .map((k) => [k]);
  for (const name of Object.keys(archive)) paths.push(["papers", name]);
  for (const [name, subject] of Object.entries(catalogue)) {
    paths.push(["questions", name, "all"]);
    for (const section of ["questions", "notes"]) {
      paths.push([section, name]);
      for (const topic of subject.sections)
        paths.push([section, name, topic.name]);
    }
  }
  return paths;
}

export function pageMetadata(parts: string[]): Metadata {
  const [section = "home", subject, topic] = parts;
  let [title, description] = pages[section as keyof typeof pages];
  if (subject) {
    const focus =
      topic === "all"
        ? subject + ": All Topics"
        : topic
          ? subject + ": " + topic
          : subject;
    const type =
      section === "notes"
        ? "Revision Notes"
        : section === "papers"
          ? "Past Papers & Marking Schemes"
          : "Exam Questions";
    title = `Leaving Cert ${focus} – ${type}`;
    description =
      section === "papers"
        ? `Find Leaving Cert ${subject} papers and marking schemes by year, language and level.`
        : section === "notes"
          ? `Revise Leaving Cert ${focus} with short notes and linked practice questions.`
          : `Practise Leaving Cert ${focus} with past exam questions, worked answers and marking schemes.`;
  }
  title += " | studyfree";
  const url = pathFor(parts);
  const images = [
    {
      url: "/studyfree-preview.png",
      width: 1200,
      height: 630,
      alt: "studyfree – Free Leaving Cert revision",
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_IE",
      siteName: "studyfree",
      title,
      description,
      url,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
