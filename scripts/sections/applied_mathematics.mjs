export default function section(q) {
  const t = q.topic.toLowerCase();
  const old = q.year < 2023;
  const n = Number(q.ref.match(/^Q(\d+)/)?.[1]);
  const motion = old ? "Linear Motion" : "Uniformly Accelerated Motion";
  const forces = "Newton’s Laws & Connected Particles";
  const impacts = "Impacts & Collisions";
  const paths = "Optimal & Critical Paths";
  const differential = "Differential Equations";
  const energy = "Work, Power, Energy & Momentum";

  if (/elastic strings|hooke/.test(t)) return "Hooke’s Law";
  if (/conservation of energy|power and resistance/.test(t)) return energy;
  if (/centre[s]? of|composite lamina|^distance$/.test(t))
    return "Centre of Gravity";
  if (/simple harmonic/.test(t)) return "Simple Harmonic Motion";
  if (
    /inertia|rotational|rigid body|physical pendulum|compound pendulum/.test(t)
  )
    return "Moment of Inertia & Rotational Motion";
  if (/circular|vertical circles|pendulum/.test(t)) return "Circular Motion";
  if (/collision|impact|restitution|kinetic energy/.test(t)) return impacts;
  if (/projectile|inclined projection/.test(t)) return "Projectiles";
  if (/^statics$|limiting friction/.test(t)) return "Statics";

  // On the old syllabus, generic subparts inherit the numbered question's topic.
  if (old) {
    if (n === 1 && /forces/.test(t)) return forces;
    return [
      null,
      motion,
      "Relative Velocity",
      "Projectiles",
      forces,
      impacts,
      "Centre of Gravity",
      "Statics",
      "Circular Motion",
      "Hydrostatics",
      differential,
    ][n];
  }

  if (
    /critical path|shortest paths|dynamic programming|route inspection|scheduling|gantt/.test(
      t,
    ) ||
    /dijkstra/i.test(q.question)
  )
    return paths;
  if (/graph theory|directed graphs|matrices|networks|spanning trees/.test(t))
    return "Networks & Graphs";
  if (
    /difference equations|geometric sequences|population modelling|loan repayments/.test(
      t,
    ) ||
    (t === "exponential decay" && /ₙ/.test(q.question)) ||
    (t.includes("cooling") && !/continuous/i.test(q.question))
  )
    return "Difference Equations";
  if (
    /differential|variable acceleration|linear resistance|exponential|cooling/.test(
      t,
    ) ||
    /chain rule/i.test(q.question)
  )
    return differential;
  if (/integration|displacement/.test(t)) return "Further Integration";
  if (t === "vectors") return "Vectors";
  if (t === "dimensional analysis") return "Dimensional Analysis";
  if (/connected|pulley|friction|forces|mathematical modelling/.test(t))
    return forces;
  return motion;
}
