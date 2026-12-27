export function sourceFolder(q, scheme = false) {
  if (q.sitting === "Deferred")
    return scheme ? "deferredmarkingschemes" : "deferredexams";
  return scheme ? "markingschemes" : "exampapers";
}

export function practiceKey(q) {
  return [q.sitting, q.year, q.level, q.paper, q.section, q.ref].join(":");
}

export function matchesSitting(q, sitting) {
  return !sitting || q.sitting === sitting;
}
