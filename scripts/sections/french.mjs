export default function section(q) {
  if (/LPA/.test(q.paper)) return "Aural Comprehension";
  if (/^(?:Section )?(?:II|B)\b/.test(q.ref)) return "Written Production";
  return "Reading Comprehension";
}
