// Demonstration content only. Not live news, not legal or regulatory advice.

export type Article = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  region: string;
  date: string;
  readMins: number;
};

export const news: Article[] = [
  {
    slug: "fatf-grey-list-review",
    title: "FATF plenary concludes review of jurisdictions under increased monitoring",
    summary:
      "An illustrative overview of how grey-list changes affect enhanced due diligence obligations for correspondent banking relationships.",
    category: "Global Standards",
    region: "Global",
    date: "Oct 28, 2026",
    readMins: 6,
  },
  {
    slug: "trade-based-ml-typologies",
    title: "Trade-based money laundering: over- and under-invoicing patterns resurface",
    summary:
      "Sample analysis of mis-described goods, phantom shipments and multiple invoicing used to move value across borders.",
    category: "Typologies",
    region: "Asia-Pacific",
    date: "Oct 26, 2026",
    readMins: 8,
  },
  {
    slug: "crypto-travel-rule",
    title: "Virtual asset service providers tighten Travel Rule compliance",
    summary:
      "What originator and beneficiary information VASPs are expected to collect and transmit for qualifying transfers.",
    category: "Virtual Assets",
    region: "Europe",
    date: "Oct 24, 2026",
    readMins: 5,
  },
  {
    slug: "beneficial-ownership-registers",
    title: "Beneficial ownership registers: transparency versus privacy debate continues",
    summary:
      "A demonstration briefing on UBO thresholds, verification challenges and access rules for obliged entities.",
    category: "Corporate Transparency",
    region: "Europe",
    date: "Oct 21, 2026",
    readMins: 7,
  },
  {
    slug: "sanctions-evasion-shipping",
    title: "Sanctions evasion through ship-to-ship transfers and flag hopping",
    summary:
      "Red flags maritime and trade finance teams monitor, from AIS gaps to sudden ownership changes.",
    category: "Sanctions",
    region: "Middle East",
    date: "Oct 19, 2026",
    readMins: 9,
  },
  {
    slug: "pmla-reporting-entities",
    title: "Expanded reporting entity scope under India's PMLA framework",
    summary:
      "Illustrative look at how professionals handling client funds may fall within reporting obligations.",
    category: "Regulation",
    region: "India",
    date: "Oct 17, 2026",
    readMins: 6,
  },
];

export const regulatoryUpdates = [
  { body: "FATF", title: "Revised guidance on Recommendation 16 (payment transparency)", date: "Oct 2026", status: "Guidance" },
  { body: "EU AMLA", title: "Draft regulatory technical standards on customer due diligence", date: "Oct 2026", status: "Consultation" },
  { body: "FinCEN", title: "Beneficial ownership reporting: updated FAQs", date: "Sep 2026", status: "Update" },
  { body: "FIU-IND", title: "Revised STR filing formats for reporting entities", date: "Sep 2026", status: "Circular" },
  { body: "FCA", title: "Financial crime guide: transaction monitoring chapter refresh", date: "Sep 2026", status: "Final rule" },
];

export const modules = [
  { slug: "aml-foundations", title: "AML Foundations", desc: "Placement, layering and integration, and why the three-stage model still matters.", lessons: 12, level: "Beginner", hours: 3 },
  { slug: "kyc-cdd-edd", title: "KYC, CDD & EDD", desc: "Risk-based onboarding, identity verification and when enhanced due diligence applies.", lessons: 16, level: "Intermediate", hours: 4 },
  { slug: "transaction-monitoring", title: "Transaction Monitoring", desc: "Scenario design, alert triage and reducing false positives without losing coverage.", lessons: 14, level: "Advanced", hours: 5 },
  { slug: "sanctions-screening", title: "Sanctions Screening", desc: "Lists, fuzzy matching, ownership rules and handling true-match escalations.", lessons: 10, level: "Intermediate", hours: 3 },
  { slug: "str-writing", title: "Writing Effective STRs", desc: "Structuring the who, what, when, where and why of a suspicious transaction report.", lessons: 8, level: "Intermediate", hours: 2 },
  { slug: "pep-risk", title: "Politically Exposed Persons", desc: "Identifying PEPs, relatives and close associates, and source-of-wealth checks.", lessons: 9, level: "Beginner", hours: 2 },
];

export const quizzes = [
  { slug: "red-flags", title: "Spot the Red Flag", questions: 10, mins: 8, topic: "Typologies" },
  { slug: "kyc-basics", title: "KYC Essentials", questions: 12, mins: 10, topic: "Onboarding" },
  { slug: "sanctions", title: "Sanctions Fundamentals", questions: 10, mins: 8, topic: "Sanctions" },
  { slug: "crypto-aml", title: "Crypto & Virtual Assets", questions: 15, mins: 12, topic: "Virtual Assets" },
];

export const sampleQuestion = {
  q: "A customer deposits cash just below the reporting threshold at several branches on the same day. Which typology does this most likely indicate?",
  options: ["Trade-based laundering", "Structuring (smurfing)", "Shell company layering", "Cuckoo smurfing"],
  answer: 1,
  explain:
    "Breaking cash deposits into amounts below a reporting threshold to avoid detection is classic structuring.",
};

export const mockTests = [
  { slug: "cams-style", title: "CAMS-style Full Mock", questions: 120, mins: 210, difficulty: "Exam-level", note: "Independent practice; not affiliated with ACAMS." },
  { slug: "kyc-analyst", title: "KYC Analyst Readiness", questions: 60, mins: 90, difficulty: "Intermediate", note: "Covers onboarding, CDD reviews and periodic refresh." },
  { slug: "tm-investigator", title: "TM Investigator Assessment", questions: 50, mins: 75, difficulty: "Advanced", note: "Alert disposition and case narrative scenarios." },
];

export const caseStudies = [
  { slug: "laundromat", title: "The Regional Laundromat Scheme", region: "Eastern Europe", amount: "$20B+ (illustrative)", lesson: "Correspondent banking gaps and shell company networks.", tag: "Layering" },
  { slug: "fintech-mule", title: "Money Mule Networks in Instant Payments", region: "United Kingdom", amount: "£45M (illustrative)", lesson: "Velocity rules and device intelligence in fraud-AML convergence.", tag: "Mule Activity" },
  { slug: "art-market", title: "High-Value Art as a Store of Value", region: "Global", amount: "$300M (illustrative)", lesson: "Opaque intermediaries and freeport storage risks.", tag: "Luxury Assets" },
];

export const knowledge = [
  { term: "Structuring", def: "Breaking transactions into smaller amounts to evade reporting thresholds." },
  { term: "UBO", def: "Ultimate Beneficial Owner: the natural person who ultimately owns or controls a customer." },
  { term: "PEP", def: "Politically Exposed Person: an individual entrusted with a prominent public function." },
  { term: "STR / SAR", def: "Suspicious Transaction / Activity Report filed with the Financial Intelligence Unit." },
  { term: "EDD", def: "Enhanced Due Diligence applied to higher-risk customers, products or geographies." },
  { term: "Travel Rule", def: "Requirement for VASPs to share originator and beneficiary data on transfers." },
  { term: "Correspondent Banking", def: "Provision of banking services by one bank to another, often cross-border." },
  { term: "Tipping Off", def: "Disclosing that a report has been or may be filed; prohibited in most regimes." },
];

export type SearchItem = { title: string; type: string; to: string };

export const searchIndex: SearchItem[] = [
  ...news.map((n) => ({ title: n.title, type: "AML News", to: "/news" })),
  ...modules.map((m) => ({ title: m.title, type: "Learning", to: "/learning" })),
  ...quizzes.map((q) => ({ title: q.title, type: "Quiz", to: "/quizzes" })),
  ...mockTests.map((t) => ({ title: t.title, type: "Mock Test", to: "/mock-tests" })),
  ...caseStudies.map((c) => ({ title: c.title, type: "Case Study", to: "/case-studies" })),
  ...knowledge.map((k) => ({ title: k.term, type: "Glossary", to: "/knowledge-centre" })),
];

export function searchContent(query: string): SearchItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return searchIndex.filter((i) => i.title.toLowerCase().includes(q) || i.type.toLowerCase().includes(q));
}
