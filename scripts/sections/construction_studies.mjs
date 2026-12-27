export default function section(q) {
  const t = q.topic.toLowerCase();
  const n = Number(q.ref.match(/^Q(\d+)/)?.[1]);
  const y = Number(q.year);
  if (q.level === "Common") return "Project & Practical";
  if (n === 1) return "Question 1 – Drawing Questions";
  if (q.level === "Ordinary") {
    const terms = y === 2001 ? 9 : y === 2003 || y >= 2008 ? 8 : 7;
    if (n === terms) return "Construction Terms & Sketches";
    if (n === 2 && y >= 2011) return "Heat Loss & Insulation";
  } else if (n === (y === 2001 ? 7 : y === 2002 ? 4 : 5)) {
    return "Heat & U-Value Calculations";
  }
  if (
    /safety|hazard|site risks|duty of care|signs|site protection|protective equipment/.test(
      t,
    ) &&
    !/stair|fire|heating|electrical/.test(t)
  )
    return "Site Safety";
  if (/sound|acoustic/.test(t)) return "Sound";
  if (/stair/.test(t)) return "Stairs";
  if (/chimney|fire|heating safety/.test(t))
    return "Fireplaces & Fire Prevention";
  if (
    /wastewater|drainage|site assessment|site suitability|site layout/.test(t)
  )
    return "Drainage";
  if (
    /\bheating|heat pump|renewable heat|hot water|solar (thermal|collection)/.test(
      t,
    )
  )
    return "Hot Water & Space Heating";
  if (
    /water|rain harvest|electric|plumbing|cistern|valve|services layout|lighting efficiency/.test(
      t,
    )
  )
    return "Services – Water, Gas & Electricity";
  if (/airtight|condensation|moisture control/.test(t))
    return "Condensation & Airtightness";
  if (/ventilation|heat recovery|timber preservation/.test(t))
    return "Wood Rot & Ventilation";
  if (
    /passive|enerphit|solar (orientation|control|shading)|overheating|thermal mass|sunspace/.test(
      t,
    )
  )
    return "Passive Design";
  if (
    /conservation|heritage|vernacular|renovation|reuse|restoration|urban renewal/.test(
      t,
    ) &&
    !/energy|timber/.test(t)
  )
    return "Conservation & Restoration";
  if (/insulation|heat loss|thermal bridg|energy retrofit|retrofit/.test(t))
    return "Heat Loss & Insulation";
  if (/\broof|attic/.test(t)) return "Roofs";
  if (/foundation|setting out/.test(t)) return "Foundations";
  if (/concrete/.test(t)) return "Concrete";
  if (/floor|radon|damp prevention/.test(t)) return "Floors";
  if (/\bdoor/.test(t) && (!t.includes("windows") || n === 3)) return "Doors";
  if (/window|glazing|daylight|kitchen lighting|weatherproofing/.test(t))
    return "Windows & Light";
  if (
    /wall|partition|timber frame|cladding|render|plaster|cavity|socket support|lintel|damp proof|damp protection/.test(
      t,
    )
  )
    return "Walls";
  if (
    /joinery|furniture|timber(?! reuse)|outdoor finishes|weather protection|worktop|cabinet|painting/.test(
      t,
    )
  )
    return "Project & Practical";
  if (
    /sustain|energy|waste|recycl|carbon|low-impact|healthy|environmental|local construction|timber reuse/.test(
      t,
    )
  )
    return "Sustainability & the Environment";
  return "Planning & Design";
}
