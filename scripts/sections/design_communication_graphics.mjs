const assemblies = "Assemblies";
const axo = "Axo, Di & Trimetric Projection";
const metric = "Axonometric Projection";
const conic = "Conic Sections";
const net = "Developments & Envelopments";
const penetration = "Interpenetration";
const planes = "Intersecting Planes & Laminar Planes";
const views = "Orthographic & Auxiliary Projection";
const perspective = "Perspective";
const skew = "Skew Lines";
const contact = "Solids in Contact";
const tetra = "Tetrahedron";
const oblique = "The Oblique Plane";
const rotation = "Rotation & Inclination of Solids";

// A1–A4, then B1–B3. Keep setup and construction steps with their parent drawing.
const higher = {
  2009: [conic, perspective, axo, contact, oblique, planes, penetration],
  2010: [skew, axo, conic, oblique, perspective, oblique, planes],
  2011: [tetra, conic, skew, contact, penetration, axo, conic],
  2012: [axo, tetra, rotation, perspective, conic, penetration, planes],
  2013: [rotation, contact, penetration, skew, views, axo, perspective],
  2014: [views, oblique, conic, perspective, planes, axo, views],
  2015: [axo, conic, planes, skew, views, penetration, perspective],
  2016: [net, views, conic, rotation, planes, conic, penetration],
  2017: [axo, conic, planes, views, conic, planes, perspective],
  2018: [axo, skew, conic, planes, perspective, net, planes],
  2019: [planes, conic, penetration, perspective, axo, conic, planes],
  2020: [axo, views, conic, skew, net, planes, perspective],
  2021: [perspective, conic, tetra, penetration, conic, planes, axo],
  2022: [skew, conic, penetration, net, planes, perspective, oblique],
  2023: [net, conic, oblique, planes, penetration, planes, axo],
  2024: [perspective, oblique, skew, contact, views, net, axo],
  2025: [axo, conic, oblique, penetration, rotation, planes, perspective],
  2026: [views, contact, net, conic, axo, oblique, planes],
};

const ordinary = {
  2009: [conic, metric, views, net, views, perspective, penetration],
  2010: [conic, contact, views, metric, penetration, views, perspective],
  2011: [metric, views, conic, contact, perspective, penetration, views],
  2012: [conic, contact, metric, net, penetration, perspective, views],
  2013: [views, perspective, net, conic, views, metric, penetration],
  2014: [conic, views, contact, perspective, metric, penetration, views],
  2015: [views, conic, perspective, contact, penetration, metric, views],
  2016: [conic, perspective, contact, views, metric, views, penetration],
  2017: [perspective, conic, rotation, contact, penetration, metric, views],
  2018: [conic, contact, perspective, views, views, penetration, metric],
  2019: [contact, perspective, conic, contact, penetration, metric, views],
  2021: [conic, contact, perspective, contact, views, metric, penetration],
  2022: [perspective, conic, contact, rotation, metric, penetration, views],
  2023: [conic, perspective, contact, views, views, penetration, metric],
  2024: [conic, perspective, views, contact, views, metric, penetration],
  2025: [perspective, conic, rotation, contact, penetration, metric, views],
  2026: [conic, contact, views, perspective, views, metric, penetration],
};

export default function section(q) {
  const [, part, n] = /^([ABC])-?(\d)/.exec(q.ref) || [];
  const ol = /562GLP/.test(q.paper);
  if (part === "C") {
    return [
      null,
      "Geological Geometry",
      "Structural Forms",
      ol ? "Structural Forms & Developments" : "Surface Geometry",
      "Dynamic Mechanisms",
      assemblies,
    ][n];
  }
  if (!ol && part === "B") {
    if (q.topic === "Skew lines") return skew;
    if (q.topic === "Rotation") return rotation;
    if (q.topic === "Axonometric axes") return axo;
    if (q.topic === "Plane traces") return oblique;
    if (q.topic === "Dihedral angles") return planes;
    if (q.topic === "Parabolas" || q.topic === "Conic sections") return conic;
    if (/^Develop |shortest surface segments/i.test(q.question)) return net;
  }
  const label = (ol ? ordinary : higher)[q.year]?.[
    Number(n) - 1 + (part === "B" ? 4 : 0)
  ];
  return !ol && label === views
    ? "Orthographic & Auxiliary Projection Plus"
    : label;
}
