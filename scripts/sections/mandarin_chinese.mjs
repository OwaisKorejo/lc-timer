export default function section(q) {
  if (q.paper.includes("LPA00")) {
    const part = q.ref.match(/^(?:Section )?([A-F])\b/)?.[1];
    if (part) return "Aural – Section " + part;
    return;
  }
  if (/^Q[1-4]\b/.test(q.ref)) return "Section A: Reading";
  if (/^Q[56]\b/.test(q.ref)) return "Section B: Writing";
}
