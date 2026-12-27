const topics = new Map();
function group(label, names) {
  for (const name of names.split("|")) topics.set(name, label);
  return label;
}

const people = group(
  "1.1 People in Business & Contract Law",
  "Contract law|Stakeholders|Contracts|Stakeholder relationships|Contract formation|Interest groups|Contract remedies|Contract termination|Contract and consumer law|Business terminology",
);
const consumer = group(
  "1.2 Consumer Protection",
  "Consumer protection|Consumer law|Consumer redress|Consumer complaints|Consumer rights|Consumer remedies|Consumer enforcement|Legal protection|Price display|Ombudsman|Small claims|Advertising regulation",
);
const relations = group(
  "1.3 Industrial Relations",
  "Industrial relations|Trade unions|Employment equality|Employment law|Industrial disputes|Industrial action|Unfair dismissal|Industrial relations and contracts|Trade unions and equality|Dispute resolution|Discrimination|Equality|Disputes|Employee relations|Dismissal|Workplace Relations Commission|Disciplinary procedures|Conflict resolution",
);
const enterprise = group(
  "2.1 Enterprise",
  "Enterprise|Intrapreneurship|Entrepreneurship|Enterprise skills|Entrepreneurship and management|Enterprise risks|Enterprise and leadership|Self-employment",
);
const leading = group(
  "3.1 Leadership & Motivation",
  "Staff motivation|Management styles|Motivation|Maslow|Leadership|Delegation|Management skills",
);
const comms = group(
  "3.2 Communication & ICT",
  "Business communication|Communication|Data protection|Meetings|Business technology|E-commerce|Company meetings|Communication barriers|Line graphs|Memoranda|Internal communication|Technology|Data presentation|Business graphs|Visual communication|Meeting procedures|Business software|ICT|Social media|Business ICT|Technology at work",
);
const planning = group(
  "3.3 Planning, Organising & Controlling",
  "Management control|Organisational structure|SWOT analysis|Strategic planning|Organisation|Planning|Operational control|SWOT|Management controls|Stock control|Financial control|Management|Quality control|Credit control|Organisation structures|Span of control|Management activities|Organisation structure|Strategic management|Controls|Matrix structure|Business concepts",
);
const finance = group(
  "4.1 Household & Business Finance and Cash Flow",
  "Hire purchase|Credit cards|Bad debts|Cash flow|Sources of finance|Finance|Capital structure|Household income|Credit assessment|Household budgeting|Leasing|Business finance|Medium-term finance|Finance and taxation|Credit unions|Long-term finance|Business loans|Overdrafts|Household finance|Company finance|Bank lending|Financing decisions|Short-term finance|Working capital|Borrowing|Current accounts|Banking|Enterprise finance|Cash flow and finance|Van finance|Cash management|Mortgages",
);
const insurance = group(
  "4.2 Insurance",
  "Insurance|Risk management|Household insurance|Underinsurance|Insurance principles|Risk reduction|Insurance documents|Insurance and taxation|Business insurance|Utmost good faith|Insurance risk",
);
const tax = group(
  "4.3 Taxation",
  "Taxation|Payroll|Indirect tax|PAYE|VAT|Tax comparison|Corporation tax",
);
const ratios = group(
  "4.4 Ratio Analysis & Business Performance",
  "Gearing|Liquidity|Profitability|Investment appraisal|Investment|Current assets|Liquidity ratios|Financial ratios|Ratio analysis|Business performance|Financial statements|Profitability ratios",
);
const hr = group(
  "4.5 Human Resource Management",
  "Employment|Recruitment|Performance appraisal|Human resource management|Human resources|Staff training|Employment duties|Employee rewards|Training|Internal recruitment|Remuneration|Selection|Mentoring|Labour costs|Pay|Retention|Remote work|Flexible working",
);
const change = group(
  "4.6 Managing Change & TQM",
  "Teamwork|Managing change|Quality management|Change management|Teams and quality|Employee participation|Teams|Empowerment|Employee empowerment",
);
const ideas = group(
  "5.1 Identifying Opportunities",
  "Product development|Innovation|Feasibility|Business ideas|Product design|Idea generation|Product development and breakeven|Product ideas",
);
const startup = group(
  "5.2 Getting Started in Business",
  "Break-even analysis|Business planning|Production methods|Start-ups|Break-even|Business plans|Break-even charts|Margin of safety|Manufacturing|Production|Revenue|Total cost|Profit|Job production|Batch production|Business start-ups|Start-up planning|Enterprise planning|Starting and marketing a business|Profit chart|Mass production",
);
const research = group(
  "5.3 Market Research & Segmentation",
  "Market research|Field research|Desk research|Target market|Market segmentation|Segmentation|Research|Niche marketing",
);
const mix = group(
  "5.4 Marketing Mix: The 4 Ps",
  "Product portfolio|Advertising|Marketing|Pricing|Product life cycle|Public relations|Branding|Advertising media|Marketing mix|Promotion|Promotional mix|Distribution channels|Retail distribution|Sales promotion|Distribution|Product marketing|Packaging|Retail marketing and expansion|Unique selling point|Sponsorship",
);
const expansion = group(
  "5.5 Business Expansion",
  "Business expansion|Mergers|Business development|Expansion|Growth",
);
const industry = group(
  "6.1 Categories of Industry",
  "Factors of production|Sectors of industry|Economic sectors|Agriculture|Primary sector|Services sector|Agribusiness|Industry|Business resources|Economic sectors and VAT|Industry sectors|Service trends|Production factors",
);
const ownership = group(
  "6.2 Ownership Structures",
  "Business ownership|Franchising|Company formation|Partnership|Limited liability|Privatisation|State enterprises|Ownership|Company structure|Company structures|Partnerships|Public companies|Co-operatives|Designated activity company|Sole trader",
);
const economy = group(
  "6.3 Business, Government & the Economy",
  "Economic indicators|Inflation|State agencies|Government and business|Interest rates|Government support|Unemployment|Recession|Economic development|Economic impact|Government policy|Government spending|Economic environment|Social policy|State enterprise support|Public expenditure|Public finances|Labour market|Economic growth|Domestic economy|Government revenue|Domestic environment|Indicators|Business climate",
);
const community = group(
  "6.4 Community Development",
  "Community development|Enterprise support|Indigenous business|Community enterprise|Local enterprise|Local economy|Enterprise supports|Enterprise agencies|Local development",
);
const ethics = group(
  "6.5 Business Ethics & Social Responsibility",
  "Business ethics|Ethics|Sustainability|Environmental responsibility|Social responsibility|Employment ethics|Environment",
);
const trade = group(
  "7.1 International Trade",
  "Trade protection|Exchange rates|International trade|Trade|Export markets|Exports|Export services|Export strategy|Imports|Exporting|Protectionism|Trade balance|Trade barriers|Trade policy|Balance of trade|International environment|International markets|Balance of payments",
);
const eu = group(
  "7.2 European Union",
  "European Union|EU policy|Single European Market|EU institutions|EU law|EU legislation|Monetary union|EU competition policy|The euro|EU policies|EU agricultural policy|EU social policy",
);
const global = group(
  "7.3 Global Business",
  "Foreign direct investment|Global business|Foreign investment|Transnational companies|Global marketing|Globalisation|International business|Multinationals|International expansion|International marketing",
);
const initials = group(
  "What Do These Initials Stand For?",
  "Business abbreviations|Abbreviations",
);
const abq = "ABQ";

export default function section(q) {
  if (
    /\bABQ\b/i.test(q.ref) ||
    (q.level === "Higher" && /^(Section 2|S2)\b/i.test(q.ref)) ||
    /^(Applied business:|Miriam’s Crèche)/.test(q.topic)
  )
    return abq;
  const s = topics.get(q.topic);
  const p = q.question || "";
  if (
    /^Expand [A-Z&]{2,}|what do these initials stand for/i.test(p) &&
    !/^Expand (?:the|a |your|on )/i.test(p)
  )
    return initials;
  if (q.topic === "Restaurant management")
    return /ratio/i.test(p) ? ratios : /incentive/i.test(p) ? mix : finance;
  if (q.topic === "Business terminology") {
    if (/sector|industry/i.test(p)) return industry;
    if (/debit|account|income/i.test(p)) return finance;
    if (/hardware/i.test(p)) return comms;
    if (/deregulation/i.test(p)) return economy;
    if (/planning/i.test(p)) return planning;
    if (/proactive/i.test(p)) return enterprise;
    if (/prototype/i.test(p)) return ideas;
  }
  if (
    s === mix &&
    /market research|segment|target market|desk research|field research|niche market/i.test(
      p,
    )
  )
    return research;
  if (s === mix && /expan|merger|acquisition/i.test(p)) return expansion;
  if (s === ideas && /break.?even|margin of safety|fixed cost/i.test(p))
    return startup;
  if (s === startup) {
    if (
      /strategic|contingency|tactical|mission statement|operational plan|types of plan|planning types|SWOT/i.test(
        p,
      )
    )
      return planning;
    if (/feasibility/i.test(p)) return ideas;
    if (/factors|labour and enterprise/i.test(p)) return industry;
    if (/sole trad/i.test(p)) return ownership;
    if (/marketing|promotion|advertis/i.test(p)) return mix;
  }
  if (s === industry && /VAT/i.test(p)) return tax;
  if (s === industry && /database/i.test(p)) return comms;
  if (s === economy && /local|community/i.test(p)) return community;
  if (s === community && /government|subsidy/i.test(p)) return economy;
  if (
    s === trade &&
    /CAP\b|agricultural policy|EU (competition|social|polic|institut)/i.test(p)
  )
    return eu;
  if (s === trade && /globalisation|multinational/i.test(p)) return global;
  if (s === ratios && /investor/i.test(p)) return people;
  if (s === relations && /contract/i.test(p) && !/employment contract/i.test(p))
    return people;
  if (s === people && /consumer|faulty/i.test(p)) return consumer;
  if (
    s === enterprise ||
    s === hr ||
    s === planning ||
    s === change ||
    s === consumer
  ) {
    if (
      /dismiss|discriminat|equal opportunit|protected .*ground|industrial relation|trade union|employment equality/i.test(
        p,
      )
    )
      return relations;
    if (
      /TQM|total quality|empower|teamwork|managing change|facilitating manager/i.test(
        p,
      )
    )
      return change;
    if (/leader|motivat|Maslow|social needs|delegat/i.test(p)) return leading;
    if (/\b(ICT|CAD)\b|alternatives to meetings/i.test(p)) return comms;
    if (/enterprise skills|entrepreneurial/i.test(p)) return enterprise;
    if (/interest groups/i.test(p)) return people;
    if (/test.market/i.test(p)) return ideas;
    if (/tertiary sector|service.sector/i.test(p)) return industry;
    if (/unemployment|rising .*employment|higher employment/i.test(p))
      return economy;
  }
  return s;
}
