import videos from "./studyclix.json" with { type: "json" };
import { examOrder } from "../app/questions/order.mjs";
import { accountingQuestion } from "./sections/accounting.mjs";
import { sectionFor } from "./sections/index.mjs";

function parent(q) {
  const ref = q.ref;
  if (q.subject === "Accounting") return accountingQuestion(q).ref;
  if (q.subject === "English" && /P1/.test(q.paper)) {
    const text = ref.match(/^(?:Section I |I )?T(?:ext )?(\d) Q?([AB])/);
    if (text) return `Text ${text[1]} ${text[2]}`;
  }
  if (
    q.subject === "Spanish" &&
    q.level === "Higher" &&
    !/LPA|LP008/.test(q.paper)
  ) {
    const reading = ref.match(/^(?:Section )?B\s*Q?([1-5])/);
    if (reading) return "B Q" + reading[1];
  }
  if (q.subject === "Business" && /\bABQ\b/.test(ref)) return "ABQ";
  if (q.subject === "Design & Communication Graphics")
    return ref.match(/^[A-C]-?\d+/)?.[0] ?? ref;
  // Keep section, text and option prefixes: numbering can restart within a paper.
  return ref.match(/^.*?\bQ\d+[AB]?(?=\s|\(|$)/)?.[0] ?? ref;
}

function part(q, root) {
  if (q.subject === "Accounting" || root === "ABQ") return root;
  const letter = q.ref.slice(root.length).match(/^\s*\(([a-z])\)/i)?.[1];
  if (!letter) return root;
  // Short-question collections contain independent prompts with the same number.
  if (
    (q.subject === "Biology" && Number(root.slice(1)) > 6) ||
    q.subject === "Mathematics" ||
    q.subject === "Applied Mathematics" ||
    (q.subject === "Physics" && ["Q5", "Q6", "Q12"].includes(root)) ||
    (q.subject === "Chemistry" && ["Q4", "Q10", "Q11"].includes(root)) ||
    (q.subject === "Physics & Chemistry" && ["Q1", "Q7"].includes(root)) ||
    (q.subject === "Agricultural Science" && root === "Q1")
  )
    return `${root} (${letter})`;
  return root;
}

function primarySection(parts) {
  const sections = Map.groupBy(parts, sectionFor);
  return [...sections].sort((a, b) => b[1].length - a[1].length)[0][0];
}

const pages = (values) => [...new Set(values)].sort((a, b) => a - b);

export function practiceQuestions(rows, context, inserts = {}) {
  const cards = [];
  const families = Map.groupBy(rows, (q) =>
    JSON.stringify([q.year, q.paper, q.scheme, q.level, parent(q)]),
  );
  for (const family of families.values()) {
    family.sort(examOrder());
    const root = parent(family[0]);
    const groups = Map.groupBy(family, (q) => {
      const key = part(q, root);
      if (
        key !== root ||
        q.subject === "Accounting" ||
        q.subject === "Biology" ||
        root === "ABQ"
      )
        return key;
      return JSON.stringify([root, sectionFor(q)]);
    });
    // Biology's linked lettered parts often share the same diagram and topic.
    const sets =
      family[0].subject === "Biology"
        ? [...Map.groupBy(groups.values(), primarySection).values()].map(
            (group) => group.flat(),
          )
        : groups.values();
    for (const parts of sets) {
      const first = parts[0];
      const { subject, year, paper, level, scheme } = first;
      const labels = [...new Set(parts.map((q) => part(q, root)))];
      const ref = parts.length === 1 ? first.ref : labels.join(", ");
      const section = primarySection(parts);
      const source =
        subject === "Accounting" ? accountingQuestion(first) : null;
      const prompts = parts.map((q) => q.page);
      const shared = parts.flatMap(
        (q) => context[`${year}/${paper}/${q.ref}`] ?? [],
      );
      // Keep the setup even when another part is indexed under a different topic.
      const previous = family
        .filter((q) => q.page < first.page)
        .map((q) => q.page);
      const paperPages =
        source?.pages ?? pages([...previous, ...shared, ...prompts]);
      const schemePages =
        source?.schemePages ?? pages(parts.map((q) => q.schemePage));
      cards.push({
        sitting: "Main",
        // An upload covers the whole numbered question, including its topic cards.
        video: videos[`${year}/${paper}/${root}`],
        subject,
        year,
        paper,
        level,
        scheme,
        ref: source?.ref ?? ref,
        section,
        page: first.page,
        pages: paperPages,
        schemePages,
        extraScheme: source?.extraScheme,
        insert:
          subject === "Spanish" &&
          level === "Higher" &&
          !/LPA|LP008/.test(paper) &&
          /^(?:Section )?B(?=\s|\d)/.test(ref)
            ? inserts[year]
            : undefined,
        parts: parts.map(({ ref, topic, question, answer, why }) => ({
          ref,
          topic,
          question,
          answer,
          why,
        })),
      });
    }
  }
  return cards;
}
