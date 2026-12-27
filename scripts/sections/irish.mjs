export default function section(q) {
  const topic = q.topic.toLowerCase();
  const ref = q.ref;
  if (
    /ch?luastuiscint/.test(topic) ||
    /LPA/.test(q.paper) ||
    (/LP1/.test(q.paper) && /^[ABC][1-3] /.test(ref))
  )
    return "Aural";
  if (/ch?eapadóireacht/.test(topic)) return "Written Expression";
  if (/^gram/.test(topic)) return "Grammar";
  if (/léamh/.test(topic)) return "Reading Comprehension";

  if (q.level === "Foundation") {
    return /^(scrí|fógra(?: |$)|cuireadh|litir(?: phearsanta|$)|foirm|cuntas|eachtra|nóta|iris na scoile)/.test(
      topic,
    )
      ? "Written Expression"
      : "Reading Comprehension";
  }
  if (!/LP2/.test(q.paper)) return "Written Expression";

  if (/^stair na/.test(topic)) return "History of Irish";
  if (/^litríocht/.test(topic) || (q.year >= 2012 && /^[QC]?4/.test(ref)))
    return "Additional Literature";
  if (/fh?ilíocht|^dánta/.test(topic) || /^[QC]?3/.test(ref)) return "Poetry";
  if (/prós/.test(topic) || /^[QC]?2/.test(ref)) return "Prose";
  return "Reading Comprehension";
}
