export default function section(q) {
  const n = Number(/^Q(\d+)/.exec(q.ref)?.[1]);
  const higher = q.level === "Higher";
  const year = Number(q.year);

  if (/P1/.test(q.paper)) {
    if (n === 1) {
      if (q.topic === "Skew lines") return "Skew Lines";
      return higher
        ? "Intersecting Planes"
        : "Orthographic & Auxiliary Projection";
    }
    if (n === 2) return "Plane Geometry & Areas";
    if (n === 3) return "Solids in Contact";
    if (n === 6) return "Conic Sections";
    if (n === (higher ? 7 : 5)) return "Sections of Solids";
    if (n === (higher ? 4 : 7)) return "Interpenetration";
    if (!higher && (year === 2002 || year === 2004))
      return "Developments & Envelopments";
    return "Loci & Spirals";
  }

  if (/P215|PB19/.test(q.paper)) {
    if (n === 1) return "Perspective";
    if (n === 2) return "Roof Geometry";
    if (n === 3) return "Shadows & Shade";
    if (n === 4 || n === 6) return "Structural Forms";
    if (n === 5) return higher ? "Geological Geometry" : "Isometric Drawing";
    return higher ? "Earthworks" : "Contours & Geological Geometry";
  }

  if (/P214|PA20/.test(q.paper)) {
    if (/^Q[56]\s*(?:Section )?B/.test(q.ref)) return "Computer-Aided Design";
    if (n === 1) return "Assembly Drawings";
    if (n === (higher ? 2 : 3)) return "Cams & Mechanisms";
    if (n === (higher ? (year === 2001 ? 4 : 3) : 2))
      return "Sheet Metal Developments";
    if (!higher)
      return n === 4
        ? "Working Drawings & Machine Components"
        : "Isometric Drawing";
    if (n === (year === 2001 ? 5 : 6)) return "Gears & Machine Components";
    if (year === 2006 && n === 5) return "Helices";
    if (n === (year === 2001 ? 3 : year <= 2005 ? 4 : 5))
      return "Working Drawings & Machine Components";
    return "Isometric Drawing";
  }
}
