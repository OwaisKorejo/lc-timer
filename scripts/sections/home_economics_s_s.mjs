const building = "Elective 1: Housing, Planning & Building";
const housing = "Elective 1: Irish Housing";
const heat = "Elective 1: Heating, Water & Lighting";
const energy = "Elective 1: Energy & Emissions";
const interiors = "Elective 1: Interior Design";
const foods = "Foods: Meat, Fish, Cereals, Fruit, Vegetables, Dairy & Eggs";
const prep = "Meal Planning & Preparation";
const safety = "Food Spoilage & Safety";
const industry = "Food Industry & Packaging";
const health = "Diet & Health";
const protein = "Nutrition: Protein";
const carbs = "Nutrition: Carbohydrates";
const vitamins = "Nutrition: Vitamins & Minerals";
const fats = "Nutrition: Lipids";
const money = "Household Finances";
const appliances = "Household Appliances";
const law = "Marriage & Family Law";
const older = "Older Persons";

function electiveOne(t, s) {
  if (
    /interior|colour|furni|finish|floor covering|kitchen design|open-plan|storage|textiles|household (materials|plastics)/i.test(
      t,
    )
  )
    return interiors;
  if (
    /heat loss|heat transfer|energy|insulation|electric|appliances|^environment$/i.test(
      t,
    )
  )
    return energy;
  if (/heat|light|water|ventilation|condensation|thermostat/i.test(t))
    return heat;
  if (
    /wall finish|kitchen|open-plan|redecorat|room layout|interior|furniture|solid wood/i.test(
      s,
    )
  )
    return interiors;
  if (/thermostat|thermal comfort|lighting|heating/i.test(s)) return heat;
  if (/energy-saving/i.test(s)) return energy;
  if (
    /housing (history|choice|costs|needs|provision|supports|tenure|in later life)|social housing|renting/i.test(
      t,
    )
  )
    return housing;
  if (
    /housing (needs|provision|sector|quality)|met (demand|differing needs)|local authority|co-operative|\brent|homeless|ownership|social housing|accommodation|compare housing|distribution of new housing/i.test(
      s,
    )
  )
    return housing;
  return building;
}

function electiveTwo(t, s) {
  if (
    /fabric|fibre|knit|finish|textile (decoration|testing|crafts)/i.test(t) ||
    /fabric|fibre|cotton|nylon|polyester|viscose|wool|knit|functional finish|performance test|applying (colour|a design)|colour application/i.test(
      s,
    )
  )
    return "Elective 2: Fabrics";
  return "Elective 2: Patterns & Fashion";
}

function electiveThree(t, s) {
  if (
    /education|school|third-level|qualification|study/i.test(t) ||
    (t === "Social studies" && /education|school/i.test(s))
  )
    return "Elective 3: Education in Ireland";
  if (
    /employment|poverty|work|career|welfare|enterprise|economic sector|social protection|family income supplement|young workers/i.test(
      t,
    ) ||
    (t === "Social studies" &&
      /employ|poverty|low-income|attitudes to work/i.test(s))
  )
    return "Elective 3: Employment, Unemployment & Poverty";
  return "Elective 3: Family Life & Leisure";
}

const core = [
  [/mortgage/i, money],
  [/housing|choosing a home/i, housing],
  [/carbohydrate|starch|sugar|dietary fibre|sweetener/i, carbs],
  [/lipid|fatty|dietary fat|fat chemistry|fat spoilage|lipoprotein/i, fats],
  [/protein/i, protein],
  [
    /vitamin|mineral|\biron|calcium|potassium|sodium|deficien|supplement/i,
    vitamins,
  ],
  [
    /spoil|preserv|contamination|hygiene|food safety|foodborne|freezing|frozen food|microbiology|mould|food storage|food protection|fermentation|food law/i,
    safety,
  ],
  [
    /packaging|food (additive|industry|agenc|label|legislation|processing|production|trend|assurance)|sensory|food enterprise|speciality food|functional food|fortification|egg labelling/i,
    industry,
  ],
  [
    /meat|fish|egg|milk|cheese|dairy|fruit|vegetable|cereal|flour|bread|grain|yoghurt|fresh produce|food classification|cooking rice/i,
    foods,
  ],
  [
    /appliance|refrigerat|microwave|kitchen equipment|technology|electrical safety|energy label/i,
    appliances,
  ],
  [
    /meal|menu|cook|recipe|grill|pastry|soup|sauce|raising agent|effects of heat|food choice|food purchas|food preparation|convenience food|food science|food chemistry|heat transfer|food culture/i,
    prep,
  ],
  [
    /nutrition|diet|energy (requirements|needs|balance)|health(?! insurance)|illness|disease|obesity|diabetes|body mass|anaemia|metabolism|digestion|pregnancy|food pyramid|eating|nutrient|osteoporosis|coeliac|hydration|portion|snack|school food|^water$|food habits/i,
    health,
  ],
  [
    /textile|fabric|fibre|laundry|clothing|flame-retardant|furnishings/i,
    "Textiles",
  ],
  [
    /budget|finance|insurance|income|credit|payment|debt|saving|pension|assurance|mortgage|expenditure|payslip|affordability|social protection|welfare/i,
    money,
  ],
  [/marriage|divorce|family law|will\b|wills|child protection/i, law],
  [/older|ageing|grandparent/i, older],
  [/environment|pollution|waste|sustainab|natural resources/i, "Environment"],
  [/energy/i, "Energy"],
  [
    /consumer|shopping|retail|home safety|kitchen safety|furniture safety|merchandising|loyalty|refund/i,
    "Consumer Studies",
  ],
  [
    /family|families|child|adolescen|parent|social|sociology|gender|management|conflict|decision making|household|state supports/i,
    "The Family",
  ],
];

export default function section(q) {
  const { topic: t, question: s, ref } = q;
  if (/C Q|\[C\]/.test(ref)) {
    if (/Q1\b/.test(ref)) return electiveOne(t, s);
    if (/Q2\b/.test(ref)) return electiveTwo(t, s);
    if (/Q3\b/.test(ref)) return electiveThree(t, s);
  }

  // Some older papers group unrelated subparts under one broad topic.
  if (/^family|^social change/i.test(t)) {
    if (
      /marriage|marital|divorce|making a will|maintenance legislation|family home protection|children’s rights|rights of children/i.test(
        s,
      )
    )
      return law;
    if (/older people|grandparents|living longer/i.test(s)) return older;
  }
  if (/^housing|^household management/i.test(t) && /mortgage|credit/i.test(s))
    return money;
  if (/^(nutrition|cooking processes|food science|digestion)$/i.test(t)) {
    if (/fish|eggs?|meat|flour/i.test(s)) return foods;
    if (/pasta/i.test(s)) return prep;
    if (/casein|protein|trypsin/i.test(s)) return protein;
    if (/carbohydrate|sugar/i.test(s)) return carbs;
    if (/omega-3|mayonnaise/i.test(s)) return fats;
    if (/vitamin A|folate/i.test(s)) return vitamins;
    if (/bacteria|microbial|yeast|HACCP/i.test(s)) return safety;
    if (/added-value|fortification/i.test(s)) return industry;
  }
  if (
    /^(Dairy foods|Egg nutrition)$/i.test(t) &&
    /industry responses|Irish food producers|packaging and labelling/i.test(s)
  )
    return industry;
  if (t === "Consumer research") {
    if (/sensory|food industry|food labels|Bord Bia|packaging|seafood/i.test(s))
      return industry;
    if (/eating habits/i.test(s)) return health;
    if (/food processor/i.test(s)) return appliances;
  }
  if (
    /heat transfer|energy efficiency|household management/i.test(t) &&
    /microwave|kettle|washing machine/i.test(s)
  )
    return appliances;
  return core.find(([pattern]) => pattern.test(t))?.[1];
}
