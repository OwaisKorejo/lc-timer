const legacy = [
  null,
  "Athens at War",
  "Power and Identity",
  "Late Roman Republic",
  "Roman Historians",
  "Greek Drama",
  "World of Heroes",
  "Augustan Writers",
  "Greek Art and Architecture",
  "Philosophy",
  "Roman Art and Architecture",
];

export default function section(q) {
  if (q.year < 2023) return legacy[Number(q.ref.match(/\d+/)[0])];
  const t = q.topic;
  if (/funer|burial|afterlife/i.test(t)) return "Funerary Practices";
  if (/entertainment|spectacle|colosseum/i.test(t)) return "Roman Spectacle";
  if (/tragedy|theatre|medea|dionysia/i.test(t)) return "Greek Drama";
  if (
    /temple|parthenon|erechtheion|architecture|vesta|women|greek religion/i.test(
      t,
    ) ||
    (t === "Roman religion" && q.year === 2026)
  )
    return "Temples";
  if (
    /myth|gods|goddesses|pottery|judgement of paris|divine justice|roman religion/i.test(
      t,
    ) ||
    (t === "Horace" && q.year === 2024 && q.level === "Higher")
  )
    return "Mythology";
  if (/horace|plato|ethics/i.test(t)) return "Philosophy";
  if (
    /epic|odyssey|odysseus|aeneid|aeneas|troy|underworld|augustan ideology/i.test(
      t,
    )
  )
    return "World of Heroes";
  return "Power and Identity";
}
