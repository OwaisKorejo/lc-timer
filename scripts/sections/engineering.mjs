const higher = [
  "Testing of Materials and Products",
  "Heat Treatment",
  "Structure of Materials & Equilibrium Diagrams",
  "Welding",
  "Polymers",
  "Machining & Metrology",
  "Mechanisms",
];

const ordinary = [
  "Metallurgy & Material Selection",
  "Heat Treatment & Material Properties",
  "Welding & Soldering",
  "Polymers",
  "CNC & Centre Lathe",
  "Machining & Metrology",
];

export default function section(q) {
  if (q.level === "Common") return "Practical Exam";
  const n = Number(q.ref.match(/^Q(\d+)/)[1]);
  if (n === 1) return "Q1 – Short Questions";

  const alternative = /\b(?:alternative|or)\b/i.test(q.ref);
  const electronics = "Energy, Electronics & Robotics";
  if (/pneumatic/i.test(q.topic)) return "Pneumatics";
  if (/robot|electronic|circuit/i.test(q.topic)) return electronics;
  if (q.level === "Higher") {
    // The separate special topic shifted the remaining questions by one.
    if (q.year >= 2021 && n === 2) return "Q2 – Special Topic";
    const index = n - (q.year >= 2021 ? 3 : 2);
    if (alternative && (index === 3 || index === 6)) return electronics;
    return higher[index];
  }

  // The first two long questions were reversed in 2001 and 2002.
  const index = q.year <= 2002 && n <= 3 ? 3 - n : n - 2;
  if (alternative && (index === 1 || index === 5)) {
    return electronics;
  }
  return ordinary[index];
}
