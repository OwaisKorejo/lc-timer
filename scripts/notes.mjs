import { readdirSync, readFileSync } from "node:fs";

export function readNotes() {
  const folder = new URL("./notes/", import.meta.url);
  const subjects = new Map();
  for (const file of readdirSync(folder).filter((name) =>
    name.endsWith(".json"),
  )) {
    const group = JSON.parse(readFileSync(new URL(file, folder), "utf8"));
    for (const [subject, topics] of Object.entries(group)) {
      if (subjects.has(subject)) throw Error("Duplicate notes: " + subject);
      subjects.set(subject, topics);
    }
  }
  return subjects;
}
