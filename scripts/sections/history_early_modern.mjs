const ireland = [
  "Reform and Reformation in Tudor Ireland",
  "Rebellion and Conquest in Elizabethan Ireland",
  "Kingdom v. Colony: The Struggle for Mastery in Ireland",
  "Establishing a Colonial Ascendancy",
  "Colony versus Kingdom: Tensions in Mid-18th Century Ireland",
  "The End of the Irish Kingdom and the Establishment of the Union",
];
const europe = [
  "Europe from Renaissance to Reformation",
  "Religion and Power: Politics in the Later 16th Century",
  "The Eclipse of Old Europe",
  "Europe in the Age of Louis XIV",
  "Establishing Empires",
  "Empires in Revolution",
];

// Prescribed documents topics rotate every two years, starting in 2006.
const documents = [ireland[1], europe[0], ireland[0], europe[1]];

export default function section(q) {
  const match = /^(Section [23]|Ireland|Europe) T(?:opic )?([1-6])\b/.exec(
    q.ref,
  );
  if (match) {
    const topics =
      match[1] === "Section 2" || match[1] === "Ireland" ? ireland : europe;
    return topics[match[2] - 1];
  }
  return documents[Math.floor((q.year - 2006) / 2) % documents.length];
}
