// The club's roadmaps, rebuilt from the PDFs in the BSAC "UltimateGuide" Drive folder.
// Content lives in the JSON files beside this one; this file holds the catalog.

import coalesce from "./coalesce.json";
import dataPlaybook from "./data-playbook.json";
import pixelChamp from "./pixel-champ.json";
import rowAndOrder from "./row-and-order.json";

export const DRIVE_FOLDER = "https://drive.google.com/drive/folders/1Z7I9NtWGKpVZF84nthQUJVqHpD14DO1u";
const drive = (id) => `https://drive.google.com/file/d/${id}/view`;

export const roadmaps = [
  {
    slug: "data-playbook",
    kind: "playbook",
    name: "The Data Playbook",
    kicker: "Placement roadmap",
    tagline: "From fundamentals to industry readiness.",
    summary:
      "A structured learning path across four engineering disciplines: Data Engineering, Data Analytics, Data Science & AI, and Full-Stack & FDE. Every topic comes with a resource and a hands-on task.",
    unit: "topics",
    pdf: drive("1DGS8pqrb99648FaYR_7E_rdkiEgfJNpL"),
    data: dataPlaybook,
  },
  {
    slug: "pixel-champ",
    kind: "questions",
    name: "Pixel Champ",
    kicker: "Interview question bank",
    tagline: "Train smart. Prioritize what matters. Win the interview.",
    summary:
      "The data science, machine learning & GenAI interview question bank: 10 parts, 70 technical domains, every question tiered by priority and linked to its answer.",
    unit: "questions",
    pdf: drive("1ul3o0Z8xmIZbyJwpg1MnMAYWIb_nQEhM"),
    data: pixelChamp,
  },
  {
    slug: "row-and-order",
    kind: "practice",
    name: "ROW and ORDER",
    kicker: "The SQL practice book",
    tagline: "105 LeetCode questions. 350 production problems.",
    summary:
      "A 105-question LeetCode database checklist, then 350 scenario problems with full SQL solutions across 16 thematic tracks, all written against one enterprise schema.",
    unit: "problems",
    pdf: drive("1BOoCC8VKJnDLWzkE0fnDR_GL-LoDdVC4"),
    data: rowAndOrder,
  },
  {
    slug: "coalesce",
    kind: "guide",
    name: "COALESCE",
    kicker: "The ultimate SQL guide",
    tagline: "Database fundamentals to window functions.",
    summary:
      "A comprehensive SQL learning guide: 7 chapters and 40 sections covering queries, joins, subqueries, aggregations, window functions and advanced concepts, with worked questions in every section.",
    unit: "lessons & questions",
    pdf: drive("1A6GL8gMJJ_yA5oFXX3W9LJX6TvHFr-NR"),
    // Served from /public so every section can open at its exact page.
    reader: "/roadmaps/coalesce-sql-guide.pdf",
    data: coalesce,
  },
];

export function getRoadmap(slug) {
  return roadmaps.find((r) => r.slug === slug);
}

export function countItems(data) {
  let n = 0;
  for (const s of data.sections) for (const g of s.groups) n += g.items.length;
  return n;
}

export function countGroups(data) {
  return data.sections.reduce((n, s) => n + s.groups.length, 0);
}

/** Lightweight card info for the hub and the home page (no item payloads). */
export function roadmapCards() {
  return roadmaps.map((r) => ({
    slug: r.slug,
    name: r.name,
    kicker: r.kicker,
    tagline: r.tagline,
    summary: r.summary,
    unit: r.unit,
    total: countItems(r.data),
    sections: r.data.sections.length,
    groups: countGroups(r.data),
  }));
}
