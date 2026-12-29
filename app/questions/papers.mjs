/** @param {string[][]} files */
export function paperDocuments(files) {
  return files.map(([path, details]) => {
    const [folder, year, filename] = path.split("/");
    const level =
      details.match(/(Higher|Ordinary|Foundation|Common) Level/)?.[1] ??
      "Other";
    const language = details.includes("(EV)")
      ? "English"
      : details.includes("(IV)")
        ? "Irish"
        : details.includes("(BV)")
          ? "Bilingual"
          : "Other";
    const label = details
      .replace(/\s*\([^()]*\)\s*$/, "")
      .replace(/(?:Higher|Ordinary|Foundation|Common|Unknown) Level/, "")
      .replace(/^\s*\/|\/\s*$/g, "")
      .trim();
    return {
      path,
      year,
      filename,
      level,
      language,
      label,
      deferred: folder.startsWith("deferred"),
      scheme: folder.endsWith("markingschemes"),
    };
  });
}

/** @param {ReturnType<typeof paperDocuments>} docs */
export function paperSelection(docs, year = "", level = "", language = "") {
  const years = [...new Set(docs.map((d) => d.year))].sort().reverse();
  const selectedYear = years.includes(year) ? year : "";
  const annual = docs.filter((d) => d.year === selectedYear);
  const levels = ["Higher", "Ordinary", "Foundation", "Common", "Other"].filter(
    (l) => annual.some((d) => d.level === l),
  );
  const selectedLevel = levels.includes(level) ? level : "";
  const atLevel = annual.filter((d) => d.level === selectedLevel);
  const languages = ["English", "Irish", "Bilingual", "Other"].filter((l) =>
    atLevel.some((d) => d.language === l),
  );
  const selectedLanguage = languages.includes(language) ? language : "";
  const matches = selectedLanguage
    ? atLevel.filter(
        (d) => d.language === selectedLanguage || d.language === "Bilingual",
      )
    : [];
  return {
    years,
    levels,
    languages,
    year: selectedYear,
    level: selectedLevel,
    language: selectedLanguage,
    matches,
  };
}
