export default function section(q) {
  // The 2009 listening papers use LP008 instead of LPA.
  if (/LP(?:A|008)/.test(q.paper)) return "Aural Comprehension";

  const ref = q.ref.replace(/^Section /, "").replace(/[ Q()]/g, "");
  if (q.level === "Ordinary") {
    if (ref.startsWith("A")) return "Reading Comprehension";
    if (ref.startsWith("B1")) return "Informal Letter/Email";
    if (ref.startsWith("B2a")) return "Note";
    if (ref.startsWith("B2b")) return "Diary Entry";
  }

  if (ref.startsWith("A1a"))
    return "Reading Comprehension – Prescribed Literature";
  if (ref.startsWith("A1b")) return "Reading Comprehension – Journalistic";
  if (ref.startsWith("A2")) return "Reading Comprehension – Short Texts";
  if (/^B[1-4]/.test(ref)) return "Reading Comprehension – Section B";
  if (ref.startsWith("B5")) return "Opinion Piece";
  if (ref.startsWith("C1a")) return "Dialogue";
  if (ref.startsWith("C1b")) return "Formal Letter/Email";
  if (ref.startsWith("C2a")) return "Diary Entry";
  if (ref.startsWith("C2b")) return "Note";
}
