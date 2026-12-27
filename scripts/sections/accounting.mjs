import { readFileSync } from "node:fs";

const sources = JSON.parse(
  readFileSync(new URL("../accounting-pages.json", import.meta.url), "utf8"),
);

export function accountingQuestion(q) {
  // From 2021, Q1 A and B are separate sets of accounts, not subparts.
  const ref = q.ref.match(/^Q[1-9]/)[0];
  const option =
    ref === "Q1" && q.year >= 2021 ? q.ref.match(/^Q1\s*\(?([AB])/)[1] : "";
  const number = ref + option;
  const key = [q.year, q.paper, number].join("/");
  const source = sources[key];
  if (!source) throw new Error("Missing Accounting source: " + key);
  return { ...source, ref: number };
}

export default function section(q) {
  return accountingQuestion(q).section;
}
