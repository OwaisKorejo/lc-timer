export default function section(q) {
  const ref = q.ref.replace(/^Section\s+/i, "");
  if (/P1/i.test(q.paper)) {
    return /^(II\b|Compos)/i.test(ref)
      ? "Composition"
      : "Reading Comprehension";
  }
  if (/^(I|Single)\b/i.test(ref)) return "Single Text";
  if (/^(II|Comparative)\b/i.test(ref)) return "Comparative Study";
  // At Ordinary level III A is the first prescribed poem, not the unseen one.
  if (
    /\bUnseen\b/i.test(ref) ||
    (q.level === "Higher" && /^III A/i.test(ref))
  ) {
    return "Unseen Poetry";
  }
  return "Prescribed Poetry";
}
