export default function language({ subject, year, ref, level, paper }) {
  // These three subjects switched from a shared three-part format in 2022.
  if (
    year >= 2022 &&
    ["Lithuanian", "Polish", "Portuguese"].includes(subject)
  ) {
    if (paper.includes("LPA00")) {
      const part = ref.replace(/^(?:Section|Część|Parte) /, "")[0];
      return (
        (subject === "Portuguese"
          ? "Listening Comprehension – Part "
          : "Aural – Section ") + part
      );
    }
    const firstWriting = level === "Higher" ? 3 : 4;
    return Number(ref.match(/^Q(\d+)/)?.[1]) >= firstWriting
      ? "Written Production"
      : "Reading Comprehension";
  }
  const part = ref
    .replace(
      /^(?:Part|Opgave|Ülesanne|Parte|Partea(?: a)?|Taqsima|Część|Časť|Del|Tehtävä) /,
      "",
    )
    .trim();
  // Shortened papers numbered the two essay options under Part II.
  if (
    /^(?:III\b|II\s\(?[12ab]\b|Трета|3\. del|(?:Deel|Group|Ομάδα|Část) 3)/i.test(
      part,
    )
  )
    return subject === "Portuguese" ? "Composition" : "Essay Writing";
  if (/^(?:II\b|Втора|2\. del|(?:Deel|Group|Ομάδα|Část) 2)/i.test(part))
    return "Commentary";
  if (subject === "Finnish" && /\([a-e]\)$/.test(part))
    return "Vocabulary in Context";
  return "Reading Comprehension";
}
