export default function section(q) {
  const { paper, ref, topic, question } = q;
  // Both 2008 listening papers use LP002 instead of LPA.
  if (/LP(?:A|002)/.test(paper)) return "Listening Comprehension";
  if (/kanji|hiragana/i.test(topic)) return "Kanji";
  if (
    /particles/i.test(topic) ||
    (topic === "Grammar" && /particles/i.test(question))
  )
    return "Particles";
  if (/grammar|verb|tense|negative|\bforms?\b|linking clauses/i.test(topic))
    return "Grammar";
  if (q.level === "Ordinary" && q.year >= 2012 && /^Q4\b/.test(ref))
    return "Cloze Test";
  if (/^Q[456]\b/.test(ref) || topic === "Written expression")
    return "Written Expression";
  if (topic === "Translation" || /^Translate\b/i.test(question))
    return "Translation";
  if (
    /society|culture/i.test(topic) &&
    !/^(Reading:|Popular culture)/.test(topic)
  )
    return "Culture and Society";
  return "Reading Comprehension";
}
