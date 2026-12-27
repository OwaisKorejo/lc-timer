const sections = {
  A: "A – The Search for Meaning & Values",
  B: "B – Christianity",
  C: "C – World Religions",
  D: "D – Moral Decision Making",
  E: "E – Religion & Gender",
  F: "F – Issues of Justice & Peace",
  G: "G – Worship, Prayer & Ritual",
  H: "H – The Bible",
  I: "I – Religion: The Irish Experience",
  J: "J – Religion & Science",
};

export default function section(q) {
  // Only Section A uses standalone numbered questions.
  if (/^Q[123]\b/.test(q.ref)) return sections.A;
  const letter = q.ref.match(/^(?:Section |Q)?([A-J])(?=\s|\d|$)/)?.[1];
  return sections[letter];
}
