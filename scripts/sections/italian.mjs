// Classify the complete advert, including vocabulary and matching subquestions.
function advert(year, n) {
  if (
    (n === 1 && (year >= 2010 || [2003, 2004, 2005].includes(year))) ||
    (year === 2007 && n === 2) ||
    (year === 2009 && n === 5)
  )
    return "Job Advertisements";
  const key = year * 10 + n;
  if (
    [20073, 20074, 20104, 20152, 20155, 20175, 20184, 20242, 20254].includes(
      key,
    )
  )
    return "Competitions";
  if (
    [
      20014, 20044, 20096, 20102, 20113, 20154, 20174, 20185, 20214, 20234,
      20245, 20255, 20265,
    ].includes(key)
  )
    return "Rules/Safety Instructions";
  if (
    [
      20012, 20024, 20042, 20063, 20071, 20081, 20084, 20091, 20094, 20112,
      20122, 20133, 20134, 20144, 20163, 20165, 20183, 20223, 20224, 20243,
      20244, 20264,
    ].includes(key)
  )
    return "Special Offers/Occasions";
  return "General Advertisements";
}

export default function section(q) {
  const ref = q.ref
    .replace(/^(Section|Listening|Aural) /, "")
    .replace(/[ Q()]/g, "");
  const higher = q.level === "Higher";
  const year = Number(q.year);
  const n = Number(ref[1]);
  if (/LP(A|002)/.test(q.paper)) {
    if (ref[0] === "A") return "Aural – News Items/Statements";
    return "Aural – Conversations";
  }
  if (ref[0] === "A")
    return higher
      ? "Reading Comprehension – Journalistic"
      : "Reading Comprehension";
  if (ref[0] === "B") {
    if (!higher) return "Ads – " + advert(year, n);
    if (n === 1) return "Reading Comprehension – Literary (Unseen)";
    return n === 3
      ? "Essay Writing – Prescribed Literature"
      : "Reading Comprehension – Prescribed Literature";
  }
  if (higher)
    return (
      "Written Composition – " +
      (n === 1 ? "Opinion Piece" : n === 2 ? "Guided" : "Formal")
    );
  if (n === 2) return "Writing – Fill in a Form";
  if (n === 3) return "Writing – Correct Order";
  return ref[2] === "b" ? "Writing – Dialogue" : "Writing – Informal Letter";
}
