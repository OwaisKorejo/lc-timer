export default function section(q) {
  const paper = q.paper.slice(-8, -6);
  const year = Number(q.year);
  const n = Number(q.ref.match(/Q(\d+)/)?.[1]);
  const composition = "Still Life & Imaginative Composition";
  switch (paper) {
    case "02":
    case "12":
      return "Life Drawing";
    case "09":
      return composition;
    case "10":
      return "Design";
    case "11":
      return "Craftwork";
    case "27":
      if (q.ref.startsWith("Section A")) return composition;
      return q.ref.includes("Craft") ? "Craftwork" : "Design";
  }

  if (year >= 2023) {
    if (n <= 7) return "Section A: Today's World";
    return n <= 13 ? "Art in Europe" : "Art in Ireland";
  }

  // The older History and Appreciation paper changed section lengths.
  const higher = q.level === "Higher";
  const irelandEnd = higher
    ? ({ 2002: 8, 2004: 8 }[year] ?? 7)
    : ({ 2001: 6, 2004: 6 }[year] ?? 7);
  if (n <= irelandEnd) return "Art in Ireland";
  const europeEnd = higher
    ? ({ 2001: 18, 2002: 18, 2004: 17, 2005: 16, 2006: 16, 2008: 16 }[year] ??
      15)
    : [2001, 2006, 2007, 2008].includes(year)
      ? 13
      : 14;
  return n <= europeEnd ? "Art in Europe" : "Appreciation of Art";
}
