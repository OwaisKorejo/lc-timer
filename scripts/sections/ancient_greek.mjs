export default function section(q) {
  const [number, part] = q.ref.split(" ");
  const higher = q.level === "Higher";
  if (higher && number === "Q1") {
    return part === "A" ? "Prose Composition" : "Prose Comprehension";
  }
  if (number === (higher ? "Q2" : "Q1")) return "Unseen Translation";
  if (number === (higher ? "Q3" : "Q2")) return "Prescribed Texts";
  // Recent papers number the history and literature/art options continuously.
  return ["A", "(i)", "(ii)", "(iii)", "(iv)"].includes(part)
    ? "Greek History"
    : "Greek Literature & Art";
}
