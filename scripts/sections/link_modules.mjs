const sections = {
  A: "Section A: Audio-Visual",
  B: "Section B: Case Study",
  C: "Section C: General Questions",
};

export default function section(q) {
  const match = /^(?:Section )?([ABC]) Q\d+/.exec(q.ref);
  return match ? sections[match[1]] : undefined;
}
