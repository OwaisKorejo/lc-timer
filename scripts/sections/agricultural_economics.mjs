export default function section(q) {
  // The 2012 long questions omit the part number.
  return /^Part (?:1|I)\b/i.test(q.ref)
    ? "Part 1 – Short Questions"
    : "Part 2 – Long Questions";
}
