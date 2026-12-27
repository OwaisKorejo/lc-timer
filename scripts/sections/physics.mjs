export default function section(q) {
  const n = Number(/^Q(\d+)/.exec(q.ref)?.[1]);
  const t = q.topic.toLowerCase();
  const s = q.question.toLowerCase();
  // The pre-2002 papers did not start with the practical section.
  const last = q.year >= 2021 ? 5 : 4;
  if (q.year >= 2002 && n <= last) {
    if (n === last || (q.year === 2021 && n === 4 && q.level === "Higher"))
      return "Experiment Questions: Electricity";
    if (
      n === 1 ||
      /boyle|pressure|mechanics/.test(t) ||
      (q.year === 2026 && n === 2 && q.level === "Higher")
    )
      return "Experiment Questions: Mechanics";
    if (
      (q.year === 2026 && n === 4) ||
      /heat|latent|calorimetry|temperature|thermometry/.test(t)
    )
      return "Experiment Questions: Heat";
    if (
      (q.year === 2026 && q.level === "Ordinary" && n === 3) ||
      /sound|string|resonance/.test(t)
    )
      return "Experiment Questions: Sound";
    return "Experiment Questions: Light";
  }

  if (/^(modern physics|atomic physics|nuclear physics|radiation)$/.test(t)) {
    if (
      /quark|lepton|antiparticle|antimatter|annihilat|pair produc|pair-produc|hadron|positron|neutrino|accelerator|gev|fermi|cockcroft|antiproton|meson|baryon/.test(
        s,
      )
    )
      return "Particle Physics";
    if (
      /fission|fusion|reactor|chain reaction|nuclear (power|energy)|mass defect|moderator|control rod/.test(
        s,
      )
    )
      return "Nuclear Energy";
    if (
      /cathode|electron beam|x-ray|thermionic|photoelectric|work function|charge and rest mass|properties of the electron/.test(
        s,
      )
    )
      return "The Electron";
    if (/infrared|electromagnetic radiations/.test(s)) return "Light";
    if (t === "modern physics")
      return /tube|display|photon|anode|electron|ray/.test(s)
        ? "The Electron"
        : "Particle Physics";
  }
  if (/particle/.test(t)) return "Particle Physics";
  if (/fission|nuclear energy|mass defect|mass–energy/.test(t))
    return "Nuclear Energy";
  if (
    /atomic|nuclear|decay|radiation|radioactiv|radiocarbon|half-life|scattering/.test(
      t,
    )
  )
    return "The Atom, Nucleus & Radioactivity";
  if (/electron(?!ic)|millikan|x-rays|photoelectric|thermionic|photons/.test(t))
    return "The Electron";

  if (
    /^(electricity|measurement|si units|magnetism|electric circuits|electrical power)$/.test(
      t,
    )
  ) {
    if (/capacit|potential difference/.test(s))
      return "Potential Difference & Capacitance";
    if (
      /electrostat|electroscope|electric field|static electricity|coulomb|surface charge|pear-shaped|van de graaff/.test(
        s,
      )
    )
      return "Static Electricity";
    if (/induc|transformer|lenz|faraday|secondary|eddy current/.test(s))
      return "Electromagnetic Induction";
    if (/galvanometer|commutator|motor|rectifier/.test(s))
      return "Applied Electricity";
    if (/magnetic|magnet/.test(s)) return "Magnets & Magnetic Fields";
    if (/resist|ohm|wire length|length of.*wire/.test(s)) return "Resistance";
    if (/diode|semiconductor|thermistor/.test(s)) return "Semiconductors";
    if (
      /fuse|rcd|socket|mains|domestic|circuit breaker|kilowatt-hour|kwh/.test(s)
    )
      return "Electric Circuits";
    if (/pressure/.test(s)) return "Pressure, Gravity & Moments";
    if (/energy|work|power/.test(s) && t === "measurement")
      return "Work, Energy & Power";
    if (t === "measurement" && /length|fine measuring/.test(s))
      return "Speed, Displacement & Velocity";
    if (/charge carrier|electric current|ammeter/.test(s))
      return "Current & Charge";
  }
  if (/capacit/.test(t)) return "Potential Difference & Capacitance";
  if (/electrostat|static electricity|electric fields|lightning/.test(t))
    return "Static Electricity";
  if (/induction|transformers|alternating current|power transmission/.test(t))
    return "Electromagnetic Induction";
  if (/magnet/.test(t) && t !== "electromagnetic spectrum")
    return "Magnets & Magnetic Fields";
  if (
    /motor|electronic|transistor|logic gates|galvanometer|electrical (instrument|meter)|^meters$|loudspeaker/.test(
      t,
    )
  )
    return "Applied Electricity";
  if (/semiconductor|diode|light sensors/.test(t)) return "Semiconductors";
  if (/resist|ohm|wheatstone|filament lamp/.test(t)) return "Resistance";
  if (
    /circuit|domestic|electrical (safety|power)|electric power|joule|electric transport/.test(
      t,
    )
  )
    return "Electric Circuits";
  if (/current|charge|^electricity$|conduction/.test(t))
    return "Current & Charge";

  if (/^(optics|geometrical optics)$/.test(t)) {
    if (
      /mirror|reflect|concave|convex|image|magnification/.test(s) &&
      !/lens|refract|internal reflection/.test(s)
    )
      return "Reflection & Mirrors";
    if (/lens|refract|internal reflection|eye/.test(s))
      return "Refraction & Lenses";
  }
  if (/mirror|^reflection$/.test(t)) return "Reflection & Mirrors";
  if (
    /refract|lens|eye|vision|optical fibres|internal reflection|snell|physical laws/.test(
      t,
    )
  )
    return "Refraction & Lenses";
  if (
    /light|optics|colour|spectrum|spectroscopy|dispersion|eclipse|grating/.test(
      t,
    )
  )
    return "Light";
  if (/sound|vibrat|resonance|harmonics/.test(t)) return "Vibration & Sound";
  if (/wave|diffraction|interference|doppler|polarisation/.test(t))
    return "Waves & Wave Motion";
  if (/^temperature|thermometry/.test(t)) return "Temperature & Thermometers";
  if (
    /heat|latent|calorimetry|changes of state|water cycle/.test(t) ||
    (t === "solar energy" && /heat|black|collector|coil|tank/.test(s))
  )
    return "Heat & Heat Transfer";

  if (/^(motion|mechanics|measurement)$/.test(t)) {
    if (/momentum|newton|force/.test(s)) return "Force, Mass & Momentum";
    if (/energy|power|work/.test(s)) return "Work, Energy & Power";
    if (/gravity|density|gravitat|planet|earth/.test(s))
      return "Pressure, Gravity & Moments";
    if (/harmonic|spring/.test(s)) return "Simple Harmonic Motion";
    if (/accelerat|fall/.test(s)) return "Acceleration";
  }
  if (/vector/.test(t)) return "Vectors & Scalars";
  if (/circular|orbit|satellite|space physics/.test(t))
    return "Circular Motion";
  if (/harmonic|pendulum|oscillation|elasticity|hooke/.test(t))
    return "Simple Harmonic Motion";
  if (
    /pressure|gravity|gravitation|moment(s|$)|equilibrium|boyle|fluid|buoyancy|gas laws|density/.test(
      t,
    )
  )
    return "Pressure, Gravity & Moments";
  if (/energy|work|power/.test(t)) return "Work, Energy & Power";
  if (/momentum|force|mass|newton|collision|dynamics|impulse/.test(t))
    return "Force, Mass & Momentum";
  if (/acceleration|free fall|vertical motion|projectile|braking/.test(t))
    return "Acceleration";
  return "Speed, Displacement & Velocity";
}
