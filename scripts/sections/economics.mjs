const concepts = "1.1 Economic Concepts";
const scarcity = "1.2 Scarcity and Choice";
const sustainable = "1.3 Sustainability";
const market = "2.1 The Market Economy";
const elasticity = "2.2 Elasticity";
const costs = "2.3 Costs of Production, Revenue & Profit";
const intervention = "2.4 Government Intervention";
const structures = "3.1 Market Structures";
const labour = "3.2 The Labour Market";
const failure = "3.3 Market Failure";
const income = "4.1 National Income";
const budget = "4.2 Fiscal Policy and the Budget Framework";
const jobs = "4.3 Employment";
const monetary = "4.4 Monetary Policy and Price Level";
const financial = "4.5 The Financial Sector";
const growth = "5.1 Economic Growth and Development";
const global = "5.2 Globalisation";
const trade = "5.3 International Trade and Competitiveness";
const topical = "6.1 Topical Questions and Statistics";

const topics = [
  [trade, /balance of payments|export growth/],
  [budget, /savings tax/],
  [monetary, /cost-push inflation/],
  [elasticity, /elasticity/],
  [
    failure,
    /external (benefits|costs)|externalities|failure|merit goods|social (costs|benefits)|private benefits/,
  ],
  [
    intervention,
    /competition policy|alcohol policy|behavioural policy|price controls|rent controls|minimum pricing|subsidies|^regulation$|market regulation|deregulation|nationalisation|privatisation|government intervention|public (utilities|enterprise)|road pricing|tax incidence/,
  ],
  [
    structures,
    /competition|oligopoly|monopol|market (structure|concentration)|advertising|branding|entry barriers|barriers to entry|firm (demand|equilibrium)|kinked demand|long-run equilibrium|price discrimination/,
  ],
  [
    sustainable,
    /sustainab|environ|energy conservation|low-carbon|solar|circular economy|food waste|marine resources|carbon taxation|electric (transport|vehicles)/,
  ],
  [
    scarcity,
    /scarcity|opportunity cost|production (frontier|possibilities)|free goods|economic goods|economic systems/,
  ],
  [
    concepts,
    /economic (analysis|concepts|statements|thinkers|thought|efficiency)|keynesian economics|macroeconomic|cost-benefit/,
  ],
  [
    market,
    /demand and supply|consumer (?!price)|utility|equimarginal|^demand(?! for money)|^supply|^exchange$|^market |^equilibrium|excess demand|joint demand|oil demand|related goods|substitutes|types of goods|economic surplus|housing (demand|market|supply)|rental market|electric car market|electricity markets/,
  ],
  [
    labour,
    /labour|wage|gender pay|factor (demand|markets)|economic rent|derived demand|skills shortages|land equilibrium/,
  ],
  [
    costs,
    /cost|^production|scale|profit|shutdown|^capital$|enterprise(?! policy)|entrepreneur|factors of production|^land$|specialisation|productivity|marginal analysis|business (size|objectives)|survival/,
  ],
  [
    monetary,
    /inflation|deflation|monetary|interest rates|price ind|central banking|euro area/,
  ],
  [
    financial,
    /bank|financial institutions|money|credit|liquidity|payments|mortgage|sme finance|eu and imf/,
  ],
  [
    income,
    /national (accounts|income|output)|circular flow|multiplier|propensity|consumption|gdp|hidden economy|shadow economy|informal economy|underground|undeclared|economic cycle|^investment$|saving/,
  ],
  [
    budget,
    /budget|fiscal|tax|debt|deficit|austerity|government (finance|revenue|spending)|public (finance|expenditure|investment|sector|payroll|services|infrastructure)|capital expenditure|sovereign|excise|vat|redistribution|keynesian policy/,
  ],
  [jobs, /employment|migration|retirement|working poverty/],
  [
    growth,
    /growth|development|foreign aid|living standards|inequality|income distribution|regional policy/,
  ],
  [
    global,
    /globalisation|multinational|foreign (direct )?investment|european|eu (membership|enlargement)|single market|brexit|international institutions/,
  ],
  [
    trade,
    /trade|exports?|imports|comparative|competitiveness|exchange rates|protectionism|open econom|balance of payments|external sector|international economy|cross-border/,
  ],
  [
    topical,
    /census|population|demograph|statistics|economic data|indicators|percentages|irish economy/,
  ],
];

// Older papers use broad labels such as “Economic policy” for unrelated questions.
const byQuestion = [
  [elasticity, /elasticit|\b(ped|yed|pes)\b/],
  [
    concepts,
    /friedman|keynes|adam smith|ricardo|malthus|economist|economic system/,
  ],
  [scarcity, /opportunity cost|scarcity/],
  [failure, /externalit|market failure|social cost|public good/],
  [structures, /monopol|oligopol|competition|price discrimination/],
  [
    intervention,
    /privatis|nationalis|regulat|price (ceiling|floor)|subsid|state ownership/,
  ],
  [
    labour,
    /wage|pay gap|pay cut|labour (supply|demand)|demand for (labour|workers)|productivity/,
  ],
  [jobs, /employment|migration|jobs|workforce/],
  [
    growth,
    /developing|development|less developed|inequality|poverty|living standard|economic growth/,
  ],
  [
    global,
    /multinational|globalisation|foreign (direct )?invest|european union|\beu\b/,
  ],
  [trade, /trade|export|import\b|exchange rate|competitiveness|tariff/],
  [monetary, /inflation|monetary|interest rate|price stability|\beuro\b|ecb/],
  [financial, /bank|loan|mortgage|credit|\bimf\b/],
  [
    budget,
    /tax|budget|expenditure|public finance|government spending|borrowing|fiscal|debt|vat|exchequer|austerity/,
  ],
  [income, /national income|gdp|gnp|multiplier|recession/],
  [sustainable, /pollution|environment|carbon|sustainab|emissions|renewable/],
  [market, /demand|supply|consumer surplus/],
  [costs, /profit|entrepreneur|enterprise|production|economies of scale/],
  [topical, /population|\bcso\b|census|demograph/],
];

function match(rules, text) {
  return rules.find(([, pattern]) => pattern.test(text.toLowerCase()))?.[0];
}

export default function section(q) {
  if (q.topic === "Capital and labour" || q.topic === "Production") {
    if (
      /labour|worker|wage|economic rent/i.test(q.question) &&
      !/marginal (product|output)|diminishing|factors? of production/i.test(
        q.question,
      )
    )
      return labour;
    return costs;
  }
  if (
    q.topic === "Employment" &&
    /wage|pay gap|pay differences|pay cut/i.test(q.question)
  )
    return labour;
  if (q.topic === "Investment") {
    if (
      /marginal efficiency|capital widening|capital deepening/i.test(q.question)
    )
      return costs;
    return match(byQuestion, q.question) ?? income;
  }
  return (
    match(topics, q.topic) ??
    match(byQuestion, q.question) ??
    (/policy|objectives|public services/i.test(q.topic)
      ? intervention
      : topical)
  );
}
