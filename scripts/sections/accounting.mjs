export default function section(q) {
  const year = Number(q.year);
  const higher = q.level === "Higher";
  const n = Number(q.ref.match(/Q(\d+)/)?.[1]);
  const b = /^Q1\s*\(?B/.test(q.ref);
  if (n === 1) {
    const choices = higher
      ? "C C S C M S C S M S M C M S C M S M C S SM MC SC CM SC SM"
      : "C M S C M D C M S C D S M C S C M S C M SC CM SC SM CM SC";
    const code = choices.split(" ")[year - 2001]?.[Number(b)];
    return (
      "Final Accounts – " +
      ({
        C: "Company",
        M: "Manufacturing",
        S: "Sole Trader",
        D: "Departmental",
      }[code] || "Company")
    );
  }
  if (n === 5) return "Interpretation of Accounts";
  if (n === 8) {
    if (
      /flexible/i.test(q.topic) ||
      (higher &&
        year === 2024 &&
        /\(a\)/.test(q.ref) &&
        !/break-even/i.test(q.topic))
    )
      return "Budgeting – Flexible";
    if (
      /absorption/i.test(q.topic) &&
      (higher ? [2006, 2014, 2020, 2023].includes(year) : true)
    )
      return "Costing – Absorption";
    if (
      /break-even|marginal|contribution/i.test(q.topic) ||
      (higher
        ? [2001, 2004, 2006, 2008, 2011, 2014, 2017, 2020, 2023, 2025]
        : [
            2003, 2004, 2006, 2008, 2010, 2012, 2014, 2016, 2018, 2020, 2022,
            2024, 2026,
          ]
      ).includes(year)
    )
      return "Costing – Marginal";
    return "Costing – Job, Product, Stock Valuation & Overhead Apportionment";
  }
  if (n === 9) {
    if (higher && [2003, 2006, 2018, 2021].includes(year))
      return "Budgeting – Flexible";
    if (/cash/i.test(q.topic)) return "Budgeting – Cash";
    if (/production|materials|manufacturing/i.test(q.topic))
      return "Budgeting – Production";
    return (higher
      ? [2002, 2004, 2007, 2010, 2012, 2013, 2015, 2023, 2024, 2026]
      : [
          2001, 2002, 2004, 2006, 2007, 2009, 2011, 2013, 2014, 2016, 2018,
          2020, 2022, 2024, 2026,
        ]
    ).includes(year)
      ? "Budgeting – Cash"
      : "Budgeting – Production";
  }
  // Q2, Q3, Q4, Q6, Q7 in each paper, starting in 2001.
  const papers = higher
    ? "TRFSN DETPC PARSN TRFCE ARSPI GFPTE ARTSI ACPFE TRGPN FDASE APNCT ERGSF DTCPI FPASE DTGFI ACNEP FRXST DISPE AVTCF PIGES TDAPF FERNC IATPS PGDFE ARSNT FCAPE"
    : "SELIF ANRCF APBSF GCRIF TPNCF RSBIF AECGF PBTIF ARNCF TBSIF ARGCF PECIF GBNSF RTACF SBEFI APTFG RNEFC ABTFS NVGFC PTSFI GERFS NBTFC SRAFG GBPFI ATCFS EGNFC";
  const code = papers.split(" ")[year - 2001]?.["23467".indexOf(n)];
  return {
    T: "Tabular Statements",
    R: "Revaluation of Fixed Assets",
    D: "Depreciation of Fixed Assets",
    V: "Fixed Assets – Depreciation & Revaluation",
    F: "Cash Flow Statements",
    S: "Service Firms",
    N: "Incomplete Records – Net Worth",
    I: "Incomplete Records – Control Account",
    E: "Correction of Errors & Suspense",
    A: "Control Accounts",
    G: "Farm Accounts",
    C: "Club Accounts",
    B: "Bank Reconciliation Statement",
    L: "Ledger Accounts",
    X: "Final Accounts – Departmental",
    P: higher ? "Published Accounts" : "Company Profit & Loss",
  }[code];
}
