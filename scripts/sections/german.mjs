const aural = {
  I: "Aural – Interview",
  II: "Aural – Telephone Message",
  III: "Aural – Conversation",
  IV: "Aural – News and Weather",
};

export default function section(q) {
  const ref = q.ref;
  if (q.paper[8] === "A") {
    const part = ref.match(
      /^(?:(?:Aural|Listening|Section|Teil|Part) )*(IV|III|II|I|[1-4])\b/,
    )?.[1];
    const roman = ["", "I", "II", "III", "IV"][part] ?? part;
    return aural[roman];
  }
  if (/Gramm/.test(ref)) return "Applied Grammar";
  if (/Äußerung/.test(ref)) return "Äußerung zum Thema";
  const writing = ref.match(
    /^(?:Schriftliche Produktion|Schreiben|Produktion) \(?([ab])\b/,
  );
  if (writing) {
    if (writing[1] === "a") return "Letter Writing";
    return q.level === "Ordinary" ? "Picture Story" : "Written Production";
  }
  const text = ref.match(/^(?:Text )?(I{1,3})\b/)?.[1];
  if (text) return "Reading Comprehension – Text " + text;
}
