export default function section(q) {
  const [number, part] = q.ref.split(" ");
  if (number === "Q1")
    return ["A", "(A)"].includes(part)
      ? "Prose Composition"
      : "Prose Comprehension";
  if (number === "Q2") return "Unseen Translation";
  if (number === "Q3")
    return ["A", "(A)"].includes(part)
      ? "Prescribed Prose"
      : "Prescribed Verse";
  if (number === "Q4") return "Grammar & Scansion";
  // From 2021 the six Q5 options are numbered continuously.
  return ["A", "(A)", "(i)", "(ii)", "(iii)"].includes(part)
    ? "Roman History"
    : "Roman Literature & Art";
}
