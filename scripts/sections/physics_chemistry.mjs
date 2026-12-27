export default function section(q) {
  const number = Number(/^Q(\d+)/.exec(q.ref)?.[1]);
  if (number === 1) return "Section A: Physics — Short Questions";
  if (number >= 2 && number <= 6) return "Section A: Physics — Long Questions";
  if (number === 7) return "Section B: Chemistry — Short Questions";
  if (number >= 8 && number <= 12)
    return "Section B: Chemistry — Long Questions";
  throw new Error("Unexpected Physics & Chemistry reference: " + q.ref);
}
