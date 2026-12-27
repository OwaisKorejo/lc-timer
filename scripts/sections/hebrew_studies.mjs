const sections = {
  A: "Section A – Family & Kingship",
  B: "Section B – Prophecy & Wisdom Literature",
  C: "Section C – Worship & Religious Practices",
  D: "Section D – Covenant & Messianic Hope",
};

export default function section(q) {
  const letter = q.ref.match(/^(?:Section )?([A-D])\b/)?.[1];
  return sections[letter];
}
