export default function section(q) {
  const n = Number(q.ref.match(/^Q(\d+)/)?.[1]);
  const old = Number(q.year) === 2001;
  const t = q.topic.toLowerCase();
  if (n === (old ? 1 : 4)) return "Short Questions";
  if (n <= 3) {
    if (q.level === "Ordinary" || old) return "Experiment Questions";
    return [
      "",
      "Experiment Q1: Titration",
      "Experiment Q2: Organic",
      "Experiment Q3: Other",
    ][n];
  }
  if (/^environmental/.test(t))
    return /water|lake|eutroph|sewage|river|phosphate|nitrate/i.test(q.question)
      ? "Water & Water Analysis"
      : "Option: Atmospheric Chemistry";
  if (/atmospher|acid rain|ozone|nitrogen cycle/.test(t))
    return "Option: Atmospheric Chemistry";
  if (/industr/.test(t)) return "Option: Industrial Chemistry";
  if (/metal|aluminium production|iron extraction/.test(t))
    return "Option: Metals";
  if (/^crystal|materials/.test(t) || (t === "polymers" && n === 11))
    return "Option: Materials & Polymers";
  if (/water/.test(t)) return "Water & Water Analysis";
  if (
    /reaction rates|rates of reaction|cataly|collision theory|activation energy/.test(
      t,
    )
  )
    return "Rates of Reaction";
  if (/equilibrium/.test(t)) return "Chemical Equilibrium";
  if (
    /redox|electrolysis|electrochemistry|oxidation numbers|reactivity series/.test(
      t,
    )
  )
    return "Oxidation & Reduction";
  if (/radioactivity/.test(t)) return "Radioactivity";
  if (
    /electron config|orbitals|energy levels|atomic spectra|flame|^chlorine$|^sodium$/.test(
      t,
    )
  )
    return "Electron Arrangement";
  if (/periodic|ionisation/.test(t)) return "Periodic Table";
  if (
    /bonding|electronegativity|intermolecular|ionic crystals|molecular (geometry|polarity|shape|structure)/.test(
      t,
    )
  )
    return "Ionic & Covalent Bonding";
  if (
    /atomic|isotopes|nuclear|^ions$/.test(t) ||
    (t === "matter" && /atom/i.test(q.question))
  )
    return "Atomic Structure";
  if (/gas|diffusion|matter|mole calculations|^moles$|the mole/.test(t))
    return "Gas Laws, Moles & Gas Properties";
  if (/^acid|weak acids|^ph$|neutralisation|indicator|titration|oxides/.test(t))
    return "Acids, Bases & pH";
  if (
    /fuel|thermochemistry|enthalpy|hess|combustion|oil refining|fractional distillation|exhaust/.test(
      t,
    ) ||
    (!old && n === 6 && /hydrocarbons|alkanes/.test(t))
  )
    return "Fuels & Thermochemistry";
  if (t === "qualitative analysis") {
    if (/ethan|aldehyde|ethyne|organic|alcohol|unsatur/i.test(q.question))
      return "Organic Chemistry";
    if (/CO₂|carbon dioxide/.test(q.question))
      return "Gas Laws, Moles & Gas Properties";
    return "Water & Water Analysis";
  }
  if (/chromatography|spectrometry|instrumental|separation/.test(t))
    return "Instrumentation & Chromatography";
  if (
    /stoichiometry|formula|percentage composition|conservation of mass|chemical quantities|solutions/.test(
      t,
    )
  )
    return "Stoichiometry, Formulae & Equations";
  return "Organic Chemistry";
}
