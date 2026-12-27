export default function section(q) {
  const n = parseInt(q.ref.slice(1), 10);
  if (q.year <= 2002) {
    if (n === 5) return "Written Composition";
    if (n >= 3) return "Literature & Prescribed Texts";
    return "Reading Comprehension";
  }
  if (n <= 6) return "Reading Comprehension";
  if (n <= 9) return "Literature & Prescribed Texts";
  if (n <= 14) return "Grammar";
  return "Written Composition";
}
