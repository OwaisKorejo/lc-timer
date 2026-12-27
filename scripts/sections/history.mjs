const ireland = [
  "Ireland and the Union",
  "Movements for Political and Social Reform",
  "Sovereignty and the Impact of Partition",
  "The Irish Diaspora",
  "Politics and Society in Northern Ireland",
  "The Republic: Government, Society and Economy",
];
const europe = [
  "Nationalism and State Formation",
  "Nation States and International Tensions",
  "Dictatorship and Democracy",
  "Division and Realignment",
  "Retreat from Empire and the Aftermath",
  "The United States and the World",
];

// Each pair of exam years shares one prescribed documents topic, starting in 2006.
const documents = [
  ireland[1],
  europe[5],
  ireland[4],
  europe[4],
  ireland[2],
  europe[2],
  ireland[5],
  europe[5],
  ireland[4],
  europe[2],
  ireland[1],
];

export default function section(q) {
  const ref = q.ref || "";
  if (ref.startsWith("Course II (Libya)"))
    return "Course II: Libya (Old Syllabus)";
  if (ref.startsWith("Course II"))
    return "Course II: Modern History (Old Syllabus)";
  if (ref.startsWith("Course I"))
    return "Course I: Early Modern History (Old Syllabus)";
  const match =
    /^(Section 2 Topic |Section 3 Topic |Ireland T|Europe T)([1-6])\b/.exec(
      ref,
    );
  if (match) {
    const topics = /^(Section 2|Ireland)/.test(ref) ? ireland : europe;
    return topics[match[2] - 1];
  }
  return (
    documents[Math.floor((q.year - 2006) / 2)] || "Documents-Based Question"
  );
}
