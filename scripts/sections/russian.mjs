export default function section(q) {
  if (q.paper[8] === "A" || /^Listening/.test(q.ref))
    return "Listening Comprehension";

  // Some 2025 references omit the Section I prefix.
  const ref = q.ref.replace(/^Section /, "").replace(/^I /, "");
  if (/^II Q1/.test(ref)) return "Language and Grammar";
  if (/^II Q3/.test(ref)) return "Guided Writing";
  if (/^II B/.test(ref) || (q.year === 2005 && /^II A/.test(ref)))
    return "Extended Writing";
  if (/^II (Q2|A)/.test(ref) || /cultur/i.test(q.topic))
    return "Cultural Awareness";
  if (/^(Q3|B)/.test(ref)) return "Matching and Sequencing";
  if (/cursive|handwrit/i.test(q.question) || /handwriting/i.test(q.topic))
    return "Cyrillic Handwriting";
  if (
    /^C| Language/.test(ref) ||
    /grammar|cases|infinitive|parts of speech|gender|number|plural|nominative|word (classes|formation|roots)|agreement|vocabulary|abbreviations|numerals|time expressions/i.test(
      q.topic,
    )
  ) {
    return "Language and Grammar";
  }
  if (/^(A|D|Q[12])/.test(ref)) return "Reading Comprehension";
}
