const topics = new Map();
function group(label, names) {
  for (const name of names.split("|")) topics.set(name, label);
}

group(
  "Algebra",
  "Rearranging formulas|Expanding brackets|Linear inequalities|Absolute value|Algebra|Binomial coefficients|Binomial expansion|Binomial theorem|Cubic polynomials|Cubic roots|Discriminant|Elimination|Equations|Factor theorem|Factorisation|Formula manipulation|Formulae|Inequalities|Intervals|Linear equations|Linear equations and inequalities|Linear programming|Polynomials|Quadratic equations|Quadratic inequalities|Quadratics|Real roots|Rearranging formulae|Remainder theorem|Simultaneous equations|Substitution|Vertex form",
);
group(
  "Arithmetic",
  "Length|Average speed|Percentage change|Applied maths|Arithmetic|Calculator arithmetic|Circular paths|Direct proportion|Distance and time|Distance tables|Estimation|Estimation and error|Flow rates|Fractions|Fractions and ratios|Inverse proportion|Inverse variation|Map scales|Mass|Measurement|Measurements|Order of operations|Percentage error|Percentages|Proportion|Proportions|Rates|Rates and counting|Rates and distance|Rates and time|Ratio|Ratios|Relative speed|Reverse percentages|Rounding|Speed|Speed and time|Temperature conversion|Time|Time and distance|Time zones|Travel arithmetic|Travel time|Travel times|Turbine modelling|Unit conversion|Units|Weighted percentages|Work rates",
);
group(
  "Number Systems",
  "Inclusion–exclusion|Common multiples|Factors|Multiples|Number|Number line|Number sets|Number theory|Place value|Prime factors|Real numbers|Scientific notation|Sets|Square numbers|Squares|Standard form|Surds|Venn diagrams",
);
group(
  "Financial Maths",
  "Tax|Commission|Compound growth|Compound interest|Consumer arithmetic|Currency|Currency and discounts|Currency and time|Currency conversion|Currency exchange|Depreciation|Discounts|Earnings|Electricity bills|Exchange rates|Finance|Financial arithmetic|Financial mathematics|Financial maths|Fuel costs|Household arithmetic|Household bills|Household finance|Income|Income tax|Linear depreciation|Loans|Loans and annuities|Marginal tax|Money|Present value|Profit|Profit and margin|Profit and mark-up|Rates and costs|Retail prices|Tax relief|Taxation|USC|Unit cost|Unit prices|Universal Social Charge|VAT|VAT and discounts|Value for money|Wages",
);
group(
  "Indices and Logs",
  "Exponentials|Exponentials and logarithms|Indices|Indices and logarithms|Logarithms|Logarithms and indices|Powers and logarithms",
);
group(
  "Complex Numbers",
  "Argand diagrams|Argand geometry|Complex geometry|Complex numbers|Complex roots|De Moivre’s theorem",
);
group(
  "Sequences & Series",
  "Lattice patterns|Arithmetic sequences|Arithmetic series|Difference equations|Geometric sequences|Geometric series|Geometric sums|Infinite series|Limits|Logarithmic sequences|Maclaurin series|Number patterns|Patterns|Quadratic sequences|Rectangle patterns|Recurrence|Recurrence relations|Recurrences|Sequences|Sequences and series|Series",
);
group("Induction", "Induction|Induction and sums|Mathematical induction");
group(
  "Functions",
  "Piecewise functions|Composition|Inverse functions|Piecewise graphs|Graph translations|Coordinate graphs|Cubic functions|Cubic graphs|Distance–time graphs|Exponential cooling|Exponential decay|Exponential functions|Exponential graphs|Exponential growth|Exponential models|Function graphs|Functions|Functions and graphs|Graph interpretation|Graph intersections|Graph transformations|Graphing cubics|Graphing lines|Graphs|Heart-rate model|Intercepts|Linear and exponential functions|Linear functions|Linear graphs|Linear models|Logarithmic models|Modelling|Parabolas|Parabolic arches|Quadratic functions|Quadratic graphs|Quadratic modelling|Quadratic models|Reading graphs|Reciprocal graphs|Time graphs",
);
group(
  "Differentiation",
  "Chain rule|Derivatives|Applications of differentiation|Calculus|Concavity|Derivative graphs|Derivative interpretation|Derivative rules|Differentiation|Distance optimisation|Exponential derivatives|Extrema|First principles|Graphical derivative|Implicit differentiation|Inflection points|Local extrema|Maximum height|Numerical methods|Optimisation|Parametric differentiation|Power rule|Rates of change|Related rates|Turning points|Volume optimisation",
);
group(
  "Integration",
  "Definite integrals|Definite integration|Integration|Mean value|Numerical integration|Simpson’s rule",
);
group(
  "Area & Volume",
  "Composite volume|Circular segments|Composite area|Arc length|Area|Area and cost|Area and perimeter|Area and volume|Area estimation|Box volume|Circle areas|Circles and cylinders|Circular sectors|Composite figures|Composite shapes|Cones|Cones and sectors|Cross-sections|Cylinders|Displacement|Frustums|Mensuration|Nets|Nets and measures|Perimeter|Prisms|Sector area|Sector nets|Sectors|Solid geometry|Solids|Sphere volume|Spheres|Spherical caps|Surface area|Surface area and volume|Trapezoidal rule|Triangle area|Triangle areas|Volume|Volumes|Volumes and sections",
);
group(
  "Geometry",
  "Angle in a semicircle|Angles|Chords|Circle angles|Circle geometry|Circle theorems|Circumcentre|Congruence|Congruence and coordinates|Enlargement|Enlargements|Equilateral triangles|Euler’s formula|Geometry|Loci|Parallelograms|Pythagoras|Pythagorean triples|Reflections|Regular polygons|Scale diagrams|Scale drawing|Scale drawings|Secant geometry|Similar triangles|Similarity|Spherical geometry|Stair geometry|Symmetry|Transformations|Triangle geometry|Turbine geometry",
);
group(
  "Geometry – Proofs & Constructions",
  "Circle proof|Compass construction|Construction|Constructions|Geometric construction|Geometric proof|Geometry proof|Geometry proofs|Incircle construction|Proof|Similarity proof",
);
group(
  "Co-ordinate Geometry of the Line",
  "Line equations|Angle between lines|Coordinates|Line slope|Angles between lines|Coordinate geometry|Coordinate geometry of the line|Distance formula|Equations of lines|Gradients|Line intercepts|Midpoints|Perpendicular bisectors|Section formula|Slopes|Straight lines",
);
group(
  "Co-ordinate Geometry of the Circle",
  "Circle tangency|Circle|Circle coordinates|Circle equations|Circle tangents|Circles|Coordinate geometry of circles|Coordinate geometry of the circle|Line and circle|Tangent circles|Tangents|The circle|Touching circles",
);
group(
  "Trigonometry",
  "Trigonometric graphs|Angle measurement error|Angles of elevation|Circular measure|Cosine graphs|Cosine rule|Elevation|Exact trigonometric values|Exact values|Flight geometry|Periodic functions|Periodic motion|Right triangles|Roof slope|Sectors and trigonometry|Sine rule|Sinusoidal functions|Three-dimensional trigonometry|Triangle trigonometry|Trig identities|Trigonometric equations|Trigonometric functions|Trigonometric identities|Trigonometric identities and arcs|Trigonometric models|Trigonometry|Unit circle|Zip-line trigonometry",
);
group(
  "Counting",
  "Combinations|Counting|Counting pairs|Factorials|Permutations",
);
group(
  "Probability",
  "Total probability|Independent events|Binomial distribution|Binomial probability|Conditional probability|Counting and probability|Equally likely outcomes|Expectation|Expected cost|Expected value|Games of chance|Geometric probability|Independence|Independent trials|Probability|Probability and sets|Probability trees|Probability without replacement|Sample spaces|Sampling without replacement",
);
group(
  "Statistics",
  "Quartiles|Stratified sampling|Stem and leaf plots|Averages|Bar charts|Best fit|Charts|Confidence intervals|Contingency tables|Correlation|Correlation and regression|Data analysis|Data interpretation|Descriptive statistics|Dispersion|Employment trends|Frequency distributions|Frequency tables|Grouped data|Histograms|Hypothesis testing|Interpreting data|Labour force statistics|Mean|Mean and median|Median|Median and range|Normal distribution|Normal percentiles|Pie charts|Property tax statistics|Range|Range and mode|Sample proportions|Sample size|Sampling|Scatter plots|Scatterplots|Sinusoidal statistics|Statistical inference|Statistics|Stem and leaf|Stem-and-leaf plots|Survey estimates|Two-way tables|Weighted mean",
);
group("Group Theory", "Group theory|Groups");
group("Matrices", "Matrices");
group("Vectors", "Vectors");

export default function section(q) {
  const { topic, question: text } = q;
  if (topic === "Coordinate geometry") {
    if (/vector/i.test(text)) return "Vectors";
    if (/circle|radius|diameter|x²\s*\+\s*y²/i.test(text))
      return topics.get("Circles");
    if (/enlarg|reflect/i.test(text)) return "Geometry";
  }
  if (topic === "Tangents" && q.paper.includes("LP1")) return "Differentiation";
  if (topic === "Proof" && /induct/i.test(text)) return "Induction";
  if (topic === "Calculus" && /integrate/i.test(text)) return "Integration";
  if (topic === "Applied maths") {
    if (/perimeter|semicircle/i.test(text)) return "Area & Volume";
    if (/t²|offshore/.test(text)) return "Differentiation";
  }
  if (topic === "Turbine geometry" && /area/i.test(text))
    return "Area & Volume";
  if (topic === "Turbine modelling" && /elevation/i.test(text))
    return "Trigonometry";
  return topics.get(topic);
}
