const levels = ["Higher", "Ordinary", "Foundation", "Common"];
const natural = new Intl.Collator("en-IE", {
  numeric: true,
  sensitivity: "base",
});
const parts = [
  "i",
  "ii",
  "iii",
  "iv",
  "v",
  "vi",
  "vii",
  "viii",
  "ix",
  "x",
  "xi",
  "xii",
];

// Keep nested roman numerals in exam order, not alphabetical order.
function reference(ref) {
  return ref.replace(/\s+/g, "").replace(/\(([ivx]+)\)/gi, (token, roman) => {
    const index = parts.indexOf(roman.toLowerCase());
    return index < 0 ? token : `(i${index + 1})`;
  });
}

export function examOrder(oldestFirst = false) {
  return (a, b) =>
    (oldestFirst ? a.year - b.year : b.year - a.year) ||
    Number(a.sitting === "Deferred") - Number(b.sitting === "Deferred") ||
    levels.indexOf(a.level) - levels.indexOf(b.level) ||
    natural.compare(a.paper, b.paper) ||
    a.page - b.page ||
    natural.compare(reference(a.ref), reference(b.ref));
}
