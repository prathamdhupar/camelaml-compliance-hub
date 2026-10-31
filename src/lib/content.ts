// Demonstration content only. Fictional, not live news, not legal or regulatory advice.
// Shapes are kept flat and serialisable so this module can later be replaced by a database.

export type Level = "Beginner" | "Intermediate" | "Advanced";

/* ------------------------------------------------------------------ NEWS */

export const newsCategories = [
  "AML",
  "KYC",
  "CFT",
  "Sanctions",
  "Transaction Monitoring",
  "Cryptocurrency AML",
  "Financial Fraud",
  "Regulatory Enforcement",
  "Compliance Updates",
] as const;

export type Article = {
  slug: string;
  title: string;
  summary: string;
  category: (typeof newsCategories)[number];
  region: string;
  regulator: string;
  source: string;
  date: string;
  readMins: number;
  trending?: boolean;
  body: string[];
};

export const news: Article[] = [
  {
    slug: "fatf-grey-list-review",
    title: "FATF plenary concludes review of jurisdictions under increased monitoring",
    summary:
      "An illustrative overview of how grey-list changes affect enhanced due diligence obligations for correspondent banking relationships.",
    category: "Compliance Updates",
    region: "Global",
    regulator: "FATF",
    source: "CamelAML Editorial (demo)",
    date: "Oct 28, 2026",
    readMins: 6,
    trending: true,
    body: [
      "At its most recent plenary in this fictional scenario, the Financial Action Task Force reviewed the progress of several jurisdictions under increased monitoring. Two jurisdictions were removed after completing their action plans, while one new jurisdiction was added following an assessment that identified strategic deficiencies in beneficial ownership transparency.",
      "For regulated firms, a change in grey-list status is more than a headline. Most risk-based frameworks treat FATF-listed jurisdictions as a higher-risk geography factor, which can trigger enhanced due diligence for customers, counterparties and correspondent relationships connected to that country.",
      "Compliance teams typically respond by refreshing country-risk scores, re-running risk assessments on exposed customers, and reviewing correspondent banking questionnaires. Delisting does not automatically reduce risk to standard levels; many firms apply a transition period while they validate that improvements are embedded.",
      "Practitioners should document the rationale for any change in treatment, keep evidence of board or committee approval, and make sure screening and monitoring rules reference the updated geography lists.",
    ],
  },
  {
    slug: "trade-based-ml-typologies",
    title: "Trade-based money laundering: over- and under-invoicing patterns resurface",
    summary:
      "Sample analysis of mis-described goods, phantom shipments and multiple invoicing used to move value across borders.",
    category: "AML",
    region: "Asia-Pacific",
    regulator: "APG",
    source: "CamelAML Research (demo)",
    date: "Oct 26, 2026",
    readMins: 8,
    trending: true,
    body: [
      "Trade-based money laundering (TBML) disguises the movement of value through trade transactions. In this illustrative briefing, analysts observed renewed use of over-invoicing on electronics and under-invoicing on agricultural commodities between related trading companies.",
      "Common red flags include unit prices far from market benchmarks, goods inconsistent with the customer's stated business, payments from unrelated third parties, and shipping routes that make no commercial sense.",
      "Trade finance teams can reduce exposure by benchmarking prices, verifying vessels and bills of lading, and escalating documentary discrepancies rather than treating them as purely operational issues.",
    ],
  },
  {
    slug: "crypto-travel-rule",
    title: "Virtual asset service providers tighten Travel Rule compliance",
    summary:
      "What originator and beneficiary information VASPs are expected to collect and transmit for qualifying transfers.",
    category: "Cryptocurrency AML",
    region: "Europe",
    regulator: "EBA",
    source: "CamelAML Editorial (demo)",
    date: "Oct 24, 2026",
    readMins: 5,
    body: [
      "The Travel Rule extends payment-transparency expectations to virtual asset transfers. VASPs must obtain, hold and transmit required originator and beneficiary information alongside qualifying transfers.",
      "In this demonstration scenario, several exchanges introduced counterparty-VASP due diligence and began rejecting transfers to unhosted wallets above a set threshold unless ownership was verified.",
      "Key challenges remain interoperability between Travel Rule protocols and handling the 'sunrise issue', where counterparties operate in jurisdictions that have not yet implemented the rule.",
    ],
  },
  {
    slug: "beneficial-ownership-registers",
    title: "Beneficial ownership registers: transparency versus privacy debate continues",
    summary: "A demonstration briefing on UBO thresholds, verification challenges and access rules for obliged entities.",
    category: "KYC",
    region: "Europe",
    regulator: "EU AMLA",
    source: "CamelAML Editorial (demo)",
    date: "Oct 21, 2026",
    readMins: 7,
    body: [
      "Beneficial ownership registers aim to reveal the natural persons who ultimately own or control legal entities. Debate continues over who may access them and how accurate the data is.",
      "For KYC teams, registers are a useful starting point but rarely sufficient on their own. Discrepancies between register data and customer-provided information should be investigated and, in many regimes, reported.",
    ],
  },
  {
    slug: "sanctions-evasion-shipping",
    title: "Sanctions evasion through ship-to-ship transfers and flag hopping",
    summary: "Red flags maritime and trade finance teams monitor, from AIS gaps to sudden ownership changes.",
    category: "Sanctions",
    region: "Middle East",
    regulator: "OFAC",
    source: "CamelAML Research (demo)",
    date: "Oct 19, 2026",
    readMins: 9,
    trending: true,
    body: [
      "Sanctions evasion in maritime trade often relies on obscuring a vessel's identity or the origin of its cargo. Illustrative techniques include disabling AIS transponders, ship-to-ship transfers in open water and frequent changes of flag or registered owner.",
      "Banks financing trade can screen vessels and their history, not just named parties, and should be alert to documents that cannot be reconciled with voyage data.",
    ],
  },
  {
    slug: "pmla-reporting-entities",
    title: "Expanded reporting entity scope under India's PMLA framework",
    summary: "Illustrative look at how professionals handling client funds may fall within reporting obligations.",
    category: "Regulatory Enforcement",
    region: "India",
    regulator: "FIU-IND",
    source: "CamelAML Editorial (demo)",
    date: "Oct 17, 2026",
    readMins: 6,
    body: [
      "India's Prevention of Money Laundering Act places obligations on 'reporting entities' to maintain records, verify clients and report suspicious transactions to FIU-IND.",
      "This demonstration article explains how professionals who manage client money or create companies on behalf of clients can be brought within scope, and what that means for onboarding and record-keeping.",
    ],
  },
  {
    slug: "terror-financing-ngos",
    title: "Protecting non-profits from terrorist financing abuse without de-risking",
    summary: "How a risk-based approach helps banks serve legitimate charities while managing CFT exposure.",
    category: "CFT",
    region: "Global",
    regulator: "FATF",
    source: "CamelAML Research (demo)",
    date: "Oct 15, 2026",
    readMins: 7,
    body: [
      "Non-profit organisations can be exploited to raise or move funds for terrorism, but blanket de-risking harms humanitarian work.",
      "A proportionate approach considers the NPO's activities, geographies and governance, and focuses monitoring on genuinely higher-risk flows such as cash withdrawals near conflict zones.",
    ],
  },
  {
    slug: "tm-model-tuning",
    title: "Transaction monitoring model tuning: reducing false positives responsibly",
    summary: "A sample walkthrough of below-the-line testing and threshold calibration.",
    category: "Transaction Monitoring",
    region: "United Kingdom",
    regulator: "FCA",
    source: "CamelAML Research (demo)",
    date: "Oct 12, 2026",
    readMins: 8,
    body: [
      "High false-positive rates consume analyst capacity and can hide genuine risk. Tuning must be evidence-based and documented.",
      "Below-the-line testing samples activity just under current thresholds to check whether suspicious behaviour is being missed before any threshold is raised.",
    ],
  },
  {
    slug: "app-fraud-mules",
    title: "Authorised push payment fraud and the mule accounts behind it",
    summary: "Demonstration analysis of how fraud proceeds are laundered through networks of recruited account holders.",
    category: "Financial Fraud",
    region: "United Kingdom",
    regulator: "PSR",
    source: "CamelAML Editorial (demo)",
    date: "Oct 9, 2026",
    readMins: 6,
    body: [
      "In authorised push payment scams, victims are tricked into sending money. Proceeds are rapidly dispersed through mule accounts, often belonging to students or job seekers.",
      "Indicators include new accounts receiving multiple inbound payments from unrelated individuals followed by immediate outbound transfers or cash withdrawals.",
    ],
  },
  {
    slug: "rbi-kyc-master-direction",
    title: "Periodic KYC updation: what an amended master direction could mean for banks",
    summary: "Illustrative guide to re-KYC cycles, video-based verification and customer communication.",
    category: "KYC",
    region: "India",
    regulator: "RBI",
    source: "CamelAML Editorial (demo)",
    date: "Oct 5, 2026",
    readMins: 5,
    body: [
      "Banks must periodically update customer KYC based on risk category. This demo explainer covers typical refresh cycles and the use of video customer identification processes.",
    ],
  },
];

export const regulatoryUpdates = [
  { body: "FATF", title: "Revised guidance on Recommendation 16 (payment transparency)", date: "Oct 2026", status: "Guidance" },
  { body: "EU AMLA", title: "Draft regulatory technical standards on customer due diligence", date: "Oct 2026", status: "Consultation" },
  { body: "FinCEN", title: "Beneficial ownership reporting: updated FAQs", date: "Sep 2026", status: "Update" },
  { body: "FIU-IND", title: "Revised STR filing formats for reporting entities", date: "Sep 2026", status: "Circular" },
  { body: "FCA", title: "Financial crime guide: transaction monitoring chapter refresh", date: "Sep 2026", status: "Final rule" },
];

/* -------------------------------------------------------------- LEARNING */

export type Module = {
  slug: string;
  title: string;
  desc: string;
  category: string;
  lessons: number;
  level: Level;
  hours: number;
  outcomes: string[];
  syllabus: { title: string; mins: number }[];
};

const syl = (...t: string[]) => t.map((title, i) => ({ title, mins: 12 + ((i * 7) % 15) }));

export const modules: Module[] = [
  {
    slug: "aml-foundations",
    title: "AML Fundamentals",
    desc: "Placement, layering and integration, and why the three-stage model still matters.",
    category: "AML Fundamentals",
    lessons: 6,
    level: "Beginner",
    hours: 2,
    outcomes: ["Explain the three stages of money laundering", "Describe the role of FIUs", "Identify predicate offences"],
    syllabus: syl("What is money laundering?", "Placement, layering, integration", "Predicate offences", "The global AML architecture", "Roles of the MLRO and FIU", "Consequences of failure"),
  },
  {
    slug: "kyc-cdd",
    title: "KYC and Customer Due Diligence",
    desc: "Risk-based onboarding, identity verification and ongoing due diligence.",
    category: "KYC and Customer Due Diligence",
    lessons: 6,
    level: "Beginner",
    hours: 3,
    outcomes: ["Apply CIP and CDD requirements", "Verify individuals and entities", "Assign customer risk ratings"],
    syllabus: syl("Customer identification", "Verifying individuals", "Verifying legal entities", "Nature and purpose of relationship", "Risk rating customers", "Periodic review"),
  },
  {
    slug: "edd",
    title: "Enhanced Due Diligence",
    desc: "When EDD applies and how to evidence source of funds and source of wealth.",
    category: "Enhanced Due Diligence",
    lessons: 5,
    level: "Intermediate",
    hours: 3,
    outcomes: ["Recognise EDD triggers", "Corroborate source of wealth", "Document senior management approval"],
    syllabus: syl("EDD triggers", "Source of funds vs source of wealth", "Corroborating evidence", "Senior management sign-off", "Ongoing enhanced monitoring"),
  },
  {
    slug: "transaction-monitoring",
    title: "Transaction Monitoring",
    desc: "Scenario design, alert triage and reducing false positives without losing coverage.",
    category: "Transaction Monitoring",
    lessons: 6,
    level: "Advanced",
    hours: 4,
    outcomes: ["Design detection scenarios", "Triage and disposition alerts", "Write defensible closure rationales"],
    syllabus: syl("Rules vs behavioural models", "Scenario design", "Alert triage", "Investigation techniques", "Tuning and testing", "Escalation to STR"),
  },
  {
    slug: "sanctions-screening",
    title: "Sanctions Screening",
    desc: "Lists, fuzzy matching, ownership rules and handling true-match escalations.",
    category: "Sanctions Screening",
    lessons: 5,
    level: "Intermediate",
    hours: 3,
    outcomes: ["Distinguish OFAC, UN and EU regimes", "Resolve potential matches", "Apply the 50% ownership rule"],
    syllabus: syl("Sanctions regimes", "Screening lists", "Fuzzy matching", "Ownership and control", "True-match escalation"),
  },
  {
    slug: "pep-adverse-media",
    title: "PEP and Adverse Media",
    desc: "Identifying PEPs, relatives and close associates, and running effective media checks.",
    category: "PEP and Adverse Media",
    lessons: 5,
    level: "Intermediate",
    hours: 2,
    outcomes: ["Classify domestic and foreign PEPs", "Run adverse media searches", "Assess materiality of findings"],
    syllabus: syl("Who is a PEP?", "Relatives and close associates", "Adverse media search strategy", "Assessing credibility", "Declassification"),
  },
  {
    slug: "typologies",
    title: "Financial Crime Typologies",
    desc: "Structuring, TBML, mule networks, shell companies and more, with worked examples.",
    category: "Financial Crime Typologies",
    lessons: 7,
    level: "Intermediate",
    hours: 4,
    outcomes: ["Recognise common typologies", "Map red flags to typologies", "Explain typologies in an STR"],
    syllabus: syl("Structuring", "Trade-based laundering", "Shell and front companies", "Money mules", "Real estate", "Professional enablers", "Emerging typologies"),
  },
  {
    slug: "regulatory-frameworks",
    title: "Regulatory Frameworks",
    desc: "FATF Recommendations, PMLA, RBI directions, US BSA and EU AML package compared.",
    category: "Regulatory Frameworks",
    lessons: 6,
    level: "Advanced",
    hours: 4,
    outcomes: ["Explain FATF's role", "Compare national regimes", "Map obligations to controls"],
    syllabus: syl("FATF and mutual evaluations", "India: PMLA and RBI", "US: BSA and FinCEN", "EU AML package and AMLA", "UK MLRs", "Building a regulatory map"),
  },
  {
    slug: "crypto-aml",
    title: "Cryptocurrency AML",
    desc: "Blockchain analytics, Travel Rule, mixers and VASP risk assessment.",
    category: "Cryptocurrency AML",
    lessons: 5,
    level: "Advanced",
    hours: 3,
    outcomes: ["Explain on-chain tracing", "Apply the Travel Rule", "Assess VASP counterparties"],
    syllabus: syl("Blockchain basics for analysts", "On-chain analytics", "Mixers and privacy coins", "Travel Rule", "VASP due diligence"),
  },
];

export const learningCategories = modules.map((m) => m.category);

/* --------------------------------------------------------------- QUESTIONS */

export type Question = { id: string; topic: string; q: string; options: string[]; answer: number; explain: string };

export const questionBank: Question[] = [
  { id: "q1", topic: "AML", q: "Which stage of money laundering involves first introducing illicit cash into the financial system?", options: ["Layering", "Integration", "Placement", "Extraction"], answer: 2, explain: "Placement is the initial entry of criminal proceeds into the financial system." },
  { id: "q2", topic: "AML", q: "Moving funds through a series of complex transfers to obscure their origin is known as:", options: ["Placement", "Layering", "Integration", "Smurfing"], answer: 1, explain: "Layering separates proceeds from their source through complex transactions." },
  { id: "q3", topic: "AML", q: "A customer deposits cash just below the reporting threshold at several branches on the same day. This most likely indicates:", options: ["Trade-based laundering", "Structuring", "Shell company layering", "Cuckoo smurfing"], answer: 1, explain: "Breaking deposits into amounts below a threshold to avoid reporting is structuring." },
  { id: "q4", topic: "KYC", q: "What is the primary purpose of Customer Due Diligence?", options: ["To sell more products", "To understand who the customer is and the risk they pose", "To calculate tax", "To set credit limits"], answer: 1, explain: "CDD establishes identity, beneficial ownership and the nature of the relationship to assess risk." },
  { id: "q5", topic: "KYC", q: "Under FATF guidance, beneficial ownership is commonly identified at which ownership threshold?", options: ["5%", "10%", "25%", "51%"], answer: 2, explain: "25% is the widely used threshold, although many regimes apply lower thresholds for higher risk." },
  { id: "q6", topic: "KYC", q: "Which customer would most likely require Enhanced Due Diligence?", options: ["A salaried domestic employee", "A foreign PEP", "A student account", "A pensioner receiving state benefits"], answer: 1, explain: "Foreign PEPs are subject to mandatory EDD under FATF Recommendation 12." },
  { id: "q7", topic: "Sanctions", q: "Under OFAC's 50% rule, an entity is blocked if it is owned 50% or more by:", options: ["Any foreign person", "One or more blocked persons in aggregate", "A listed country", "A PEP"], answer: 1, explain: "Entities owned 50% or more, individually or in aggregate, by blocked persons are themselves blocked." },
  { id: "q8", topic: "Sanctions", q: "A screening alert matches a customer's name but not date of birth or nationality. The best next step is:", options: ["Block the account immediately", "Close the alert without review", "Review identifiers and document why it is or isn't a true match", "File an STR automatically"], answer: 2, explain: "Potential matches must be resolved by comparing secondary identifiers and documenting the decision." },
  { id: "q9", topic: "Sanctions", q: "Which body maintains the Consolidated List under Security Council resolutions?", options: ["OFAC", "The United Nations", "Interpol", "The IMF"], answer: 1, explain: "UN Security Council sanctions committees maintain the UN Consolidated List." },
  { id: "q10", topic: "Transaction Monitoring", q: "Below-the-line testing is used to:", options: ["Test customer onboarding", "Check whether suspicious activity occurs just under current thresholds", "Measure staff performance", "Validate sanctions lists"], answer: 1, explain: "It samples activity below thresholds to see if thresholds are set too high." },
  { id: "q11", topic: "Transaction Monitoring", q: "Funds arrive in an account and are transferred out almost entirely within hours. This pattern is called:", options: ["Dormancy", "Rapid movement of funds (pass-through)", "Round dollar deposits", "Cash intensity"], answer: 1, explain: "Pass-through activity suggests the account is used as a conduit." },
  { id: "q12", topic: "Transaction Monitoring", q: "A good alert closure rationale should:", options: ["Say 'no concern'", "Explain what was reviewed and why activity is consistent with the profile", "Copy the alert text", "Be left blank if no STR is filed"], answer: 1, explain: "Defensible rationales explain evidence reviewed and reasoning." },
  { id: "q13", topic: "Cryptocurrency AML", q: "The FATF 'Travel Rule' applied to VASPs requires:", options: ["Physical travel to verify customers", "Sharing originator and beneficiary information with transfers", "Banning crypto transfers abroad", "Storing keys offline"], answer: 1, explain: "Recommendation 16 requires required information to accompany qualifying transfers." },
  { id: "q14", topic: "Cryptocurrency AML", q: "Which is a red flag in crypto transactions?", options: ["Using a regulated exchange", "Funds received directly from a mixer", "Holding Bitcoin long term", "Using a hardware wallet"], answer: 1, explain: "Mixers obscure transaction trails and are a recognised risk indicator." },
  { id: "q15", topic: "Cryptocurrency AML", q: "An 'unhosted wallet' is:", options: ["A wallet held at an exchange", "A wallet controlled directly by the user, not a VASP", "A stolen wallet", "A bank account"], answer: 1, explain: "Unhosted (self-custodied) wallets are not held by a regulated service provider." },
  { id: "q16", topic: "Regulatory", q: "In India, suspicious transaction reports are filed with:", options: ["SEBI", "FIU-IND", "RBI", "CBI"], answer: 1, explain: "FIU-IND receives STRs, CTRs and other reports under PMLA." },
  { id: "q17", topic: "Regulatory", q: "How many FATF Recommendations are there?", options: ["25", "40", "49", "9"], answer: 1, explain: "The FATF standards consist of 40 Recommendations." },
  { id: "q18", topic: "Regulatory", q: "'Tipping off' refers to:", options: ["Giving staff bonuses", "Informing a customer that a suspicious report has been or may be filed", "Escalating to the MLRO", "Reporting to the FIU"], answer: 1, explain: "Tipping off is prohibited because it could prejudice an investigation." },
  { id: "q19", topic: "AML", q: "Which of these is a typical money mule indicator?", options: ["Long-standing salary account", "New account receiving many payments from unrelated people then withdrawing cash", "Regular utility payments", "Mortgage repayments"], answer: 1, explain: "Multiple unrelated inbound credits followed by rapid withdrawals is a classic mule pattern." },
  { id: "q20", topic: "KYC", q: "Source of wealth refers to:", options: ["The origin of the specific funds in a transaction", "How the customer accumulated their overall wealth", "The customer's bank branch", "The currency used"], answer: 1, explain: "Source of wealth is the origin of total net worth; source of funds is the origin of specific funds." },
  { id: "q21", topic: "Sanctions", q: "Ship-to-ship transfers with AIS switched off are a red flag for:", options: ["Tax planning", "Sanctions evasion", "Insurance fraud only", "Normal shipping"], answer: 1, explain: "Disabling AIS and STS transfers can hide cargo origin or destination." },
  { id: "q22", topic: "Transaction Monitoring", q: "A CTR in India is generally required for cash transactions:", options: ["Above ₹1 lakh", "Above ₹10 lakh (or integrally connected series)", "Of any value", "Only for foreign currency"], answer: 1, explain: "Cash transactions above ₹10 lakh, or integrally connected series, are reported as CTRs." },
];

/* ---------------------------------------------------------------- QUIZZES */

export type Quiz = { slug: string; title: string; topic: string; level: Level; mins: number; desc: string; questionIds: string[] };

const ids = (topic: string) => questionBank.filter((q) => q.topic === topic).map((q) => q.id);

export const quizzes: Quiz[] = [
  { slug: "aml-basics", title: "AML Essentials", topic: "AML", level: "Beginner", mins: 5, desc: "The three stages, structuring and mule basics.", questionIds: ids("AML") },
  { slug: "kyc-basics", title: "KYC & CDD Check", topic: "KYC", level: "Beginner", mins: 5, desc: "Identity, beneficial ownership and EDD triggers.", questionIds: ids("KYC") },
  { slug: "sanctions", title: "Sanctions Fundamentals", topic: "Sanctions", level: "Intermediate", mins: 6, desc: "Lists, matching and ownership rules.", questionIds: ids("Sanctions") },
  { slug: "tm", title: "Monitoring & Alerts", topic: "Transaction Monitoring", level: "Intermediate", mins: 6, desc: "Patterns, thresholds and closure rationales.", questionIds: ids("Transaction Monitoring") },
  { slug: "crypto-aml", title: "Crypto & Virtual Assets", topic: "Cryptocurrency AML", level: "Advanced", mins: 5, desc: "Travel Rule, mixers and unhosted wallets.", questionIds: ids("Cryptocurrency AML") },
  { slug: "regulatory", title: "Regulatory Know-how", topic: "Regulatory", level: "Advanced", mins: 5, desc: "FATF, FIU-IND and tipping off.", questionIds: ids("Regulatory") },
];

export const sampleQuestion = questionBank[2]!;

export const getQuestions = (idsList: string[]) =>
  idsList.map((id) => questionBank.find((q) => q.id === id)).filter((q): q is Question => !!q);

/* ------------------------------------------------------------ MOCK TESTS */

export type MockTest = {
  slug: string;
  title: string;
  questions: number;
  mins: number;
  difficulty: string;
  note: string;
  instructions: string[];
  questionIds: string[];
};

const all = questionBank.map((q) => q.id);
const pick = (...topics: string[]) => questionBank.filter((q) => topics.includes(q.topic)).map((q) => q.id);
const baseInstructions = [
  "This is an independent practice examination, not an official paper.",
  "The timer starts when you begin and the exam submits automatically at zero.",
  "Use the question palette to jump between questions; mark any question for review.",
  "You can change answers until you submit.",
];
const mk = (slug: string, title: string, difficulty: string, note: string, qs: string[], minsPerQ = 1.5): MockTest => ({
  slug,
  title,
  difficulty,
  note,
  questionIds: qs,
  questions: qs.length,
  mins: Math.ceil(qs.length * minsPerQ),
  instructions: baseInstructions,
});

export const mockTests: MockTest[] = [
  mk("cams-style", "CAMS-style AML Practice", "Exam-level", "Broad coverage modelled on certification domains. Not affiliated with ACAMS.", all),
  mk("kyc-analyst", "KYC Analyst Assessment", "Intermediate", "Onboarding, CDD reviews and EDD decisions.", pick("KYC", "AML")),
  mk("tm-assessment", "Transaction Monitoring Assessment", "Advanced", "Alert patterns, thresholds and dispositions.", pick("Transaction Monitoring", "AML")),
  mk("nism-xxiv", "NISM Series XXIV Preparation", "Intermediate", "India-focused PMLA and KYC practice. Not an official NISM paper.", pick("Regulatory", "KYC", "Transaction Monitoring")),
  mk("sanctions-assessment", "Sanctions Screening Assessment", "Intermediate", "Regimes, matching and escalation.", pick("Sanctions", "Regulatory")),
  mk("fc-analyst", "Financial Crime Analyst Assessment", "Advanced", "Typologies, crypto and investigations.", pick("AML", "Cryptocurrency AML", "Transaction Monitoring")),
];

/* ----------------------------------------------------------- CASE STUDIES */

export type CaseStudy = {
  slug: string;
  title: string;
  region: string;
  amount: string;
  lesson: string;
  tag: string;
  level: Level;
  customer: { name: string; type: string; occupation: string; since: string; risk: string; expected: string; notes: string };
  transactions: { date: string; desc: string; amount: string; dir: "in" | "out" }[];
  redFlags: string[];
  questions: string[];
  recommended: "escalate" | "close" | "info";
  rationale: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "cash-structuring",
    title: "The Ten-Branch Deposits",
    region: "India",
    amount: "₹46.5L",
    lesson: "Structured cash deposits just below reporting thresholds.",
    tag: "Cash Structuring",
    level: "Beginner",
    customer: { name: "R. Mehra (fictional)", type: "Individual", occupation: "Self-employed, mobile accessories retailer", since: "Mar 2025", risk: "Medium", expected: "₹3–4L monthly turnover, mostly UPI", notes: "Declared single shop; no GST filings provided." },
    transactions: [
      { date: "02 Oct", desc: "Cash deposit — Branch A", amount: "₹9.8L", dir: "in" },
      { date: "02 Oct", desc: "Cash deposit — Branch C", amount: "₹9.6L", dir: "in" },
      { date: "03 Oct", desc: "Cash deposit — Branch F", amount: "₹9.9L", dir: "in" },
      { date: "04 Oct", desc: "Cash deposit — Branch B", amount: "₹8.7L", dir: "in" },
      { date: "05 Oct", desc: "Cash deposit — Branch H", amount: "₹8.5L", dir: "in" },
      { date: "06 Oct", desc: "RTGS to 'Sunline Traders'", amount: "₹45.0L", dir: "out" },
    ],
    redFlags: ["Deposits consistently just below ₹10L CTR threshold", "Multiple branches used within days", "Volume ~12× expected turnover", "Immediate consolidation and outbound transfer to an unrelated entity"],
    questions: ["Is the activity consistent with the customer's profile?", "What explanation and documents would you request?", "Does this meet the threshold for an STR?"],
    recommended: "escalate",
    rationale: "Pattern is a textbook structuring indicator with no plausible business rationale. Escalate to MLRO for STR consideration; avoid tipping off.",
  },
  {
    slug: "rapid-movement",
    title: "In and Out by Lunch",
    region: "United Kingdom",
    amount: "£312K",
    lesson: "Pass-through activity on a newly opened business account.",
    tag: "Rapid Movement",
    level: "Intermediate",
    customer: { name: "Northgate Consulting Ltd (fictional)", type: "Private limited company", occupation: "IT consultancy, 1 director", since: "Aug 2026", risk: "Medium", expected: "£20–30K monthly invoicing", notes: "Incorporated 2 months before onboarding; residential registered address." },
    transactions: [
      { date: "11 Oct 09:12", desc: "Faster Payment in — multiple remitters", amount: "£98,400", dir: "in" },
      { date: "11 Oct 11:40", desc: "Transfer out — overseas EMI account", amount: "£97,900", dir: "out" },
      { date: "14 Oct 08:55", desc: "Faster Payment in — multiple remitters", amount: "£110,200", dir: "in" },
      { date: "14 Oct 10:03", desc: "Transfer out — overseas EMI account", amount: "£109,500", dir: "out" },
      { date: "17 Oct 09:30", desc: "Faster Payment in", amount: "£103,800", dir: "in" },
      { date: "17 Oct 09:58", desc: "Transfer out — crypto exchange", amount: "£103,000", dir: "out" },
    ],
    redFlags: ["Balances near zero at end of each day", "Turnover 10× expected", "Remitters unrelated to stated business", "Funds routed to overseas EMI and crypto exchange"],
    questions: ["Who are the remitters, and do invoices exist?", "Why would a consultancy forward funds overseas within hours?", "Should the account be restricted pending review?"],
    recommended: "escalate",
    rationale: "Conduit behaviour inconsistent with profile. Escalate, request invoices and contracts, and consider fraud-victim linkage on inbound payments.",
  },
  {
    slug: "pep-property",
    title: "The Minister's Brother-in-Law",
    region: "Gulf region",
    amount: "$4.2M",
    lesson: "Source of wealth for a PEP-associated property purchase.",
    tag: "High-Risk PEP",
    level: "Advanced",
    customer: { name: "A. Karimov (fictional)", type: "Individual", occupation: "Director, construction firm", since: "Jan 2024", risk: "High (PEP — close associate)", expected: "Salary and dividends ~ $400K p.a.", notes: "Brother-in-law of a serving infrastructure minister. Firm holds government contracts." },
    transactions: [
      { date: "01 Sep", desc: "Incoming wire — offshore company (BVI)", amount: "$2,500,000", dir: "in" },
      { date: "09 Sep", desc: "Incoming wire — same BVI company", amount: "$1,700,000", dir: "in" },
      { date: "15 Sep", desc: "Payment to property developer", amount: "$4,150,000", dir: "out" },
    ],
    redFlags: ["Funds from offshore company with no clear link", "Value 10× declared annual income", "PEP association combined with public contracts", "Rapid use of funds for real estate"],
    questions: ["Who owns the BVI company?", "What corroborating evidence of source of wealth exists?", "Has senior management approved the relationship?"],
    recommended: "info",
    rationale: "Request UBO documentation for the BVI entity and independent SoW evidence before deciding; escalate if not satisfactorily corroborated.",
  },
  {
    slug: "cross-border",
    title: "Textiles That Never Shipped",
    region: "South Asia",
    amount: "$1.9M",
    lesson: "Trade payments with mismatched documents and high-risk routing.",
    tag: "Cross-Border",
    level: "Intermediate",
    customer: { name: "Silverthread Exports (fictional)", type: "Partnership", occupation: "Textile exporter", since: "2019", risk: "Medium", expected: "Exports to EU retailers", notes: "Historically consistent activity until Q3." },
    transactions: [
      { date: "05 Aug", desc: "Inbound — trading co. in free trade zone", amount: "$640,000", dir: "in" },
      { date: "19 Aug", desc: "Inbound — same trading co.", amount: "$615,000", dir: "in" },
      { date: "02 Sep", desc: "Inbound — new third-party payer", amount: "$650,000", dir: "in" },
      { date: "04 Sep", desc: "Outbound — individual accounts (6)", amount: "$1,800,000", dir: "out" },
    ],
    redFlags: ["New counterparties in a free trade zone", "Unit prices 3× market benchmarks", "Bills of lading reference a vessel not at port", "Proceeds dispersed to individuals"],
    questions: ["Do shipping documents reconcile with voyage data?", "Why the change of counterparties?", "Are prices commercially plausible?"],
    recommended: "escalate",
    rationale: "Multiple TBML indicators with document discrepancies. Escalate for STR consideration and review the trade finance relationship.",
  },
  {
    slug: "crypto-mixer",
    title: "The Mixer Withdrawal",
    region: "Europe",
    amount: "€780K",
    lesson: "Exchange deposits traced to a mixing service.",
    tag: "Cryptocurrency",
    level: "Advanced",
    customer: { name: "L. Novak (fictional)", type: "Individual", occupation: "Software developer", since: "Feb 2026", risk: "Low", expected: "Small monthly fiat purchases", notes: "Account dormant for 6 months before activity." },
    transactions: [
      { date: "20 Sep", desc: "BTC deposit — unhosted wallet", amount: "€410,000", dir: "in" },
      { date: "21 Sep", desc: "BTC deposit — unhosted wallet", amount: "€370,000", dir: "in" },
      { date: "22 Sep", desc: "Sell BTC → EUR, withdraw to bank", amount: "€775,000", dir: "out" },
    ],
    redFlags: ["Analytics show 60% exposure to a known mixer", "Dormant account suddenly active", "Immediate conversion to fiat", "Value inconsistent with profile"],
    questions: ["What does blockchain analytics reveal about origin?", "Can the customer evidence ownership of the source wallets?", "Should withdrawals be paused?"],
    recommended: "escalate",
    rationale: "Direct mixer exposure with no plausible explanation. Escalate, consider withholding further withdrawals per policy, and file where suspicion is formed.",
  },
  {
    slug: "mule-network",
    title: "Student Accounts, Many Senders",
    region: "United Kingdom",
    amount: "£58K",
    lesson: "Recruited money mules moving scam proceeds.",
    tag: "Mule Accounts",
    level: "Beginner",
    customer: { name: "J. Adeyemi (fictional)", type: "Individual", occupation: "University student", since: "Sep 2026", risk: "Low", expected: "Student loan and part-time wages", notes: "Account opened via app; device shared with 3 other customers." },
    transactions: [
      { date: "08 Oct", desc: "14 inbound payments, different senders", amount: "£21,300", dir: "in" },
      { date: "08 Oct", desc: "ATM withdrawals + transfer to peer account", amount: "£20,900", dir: "out" },
      { date: "12 Oct", desc: "19 inbound payments, different senders", amount: "£36,800", dir: "in" },
      { date: "12 Oct", desc: "Transfer to crypto on-ramp", amount: "£36,500", dir: "out" },
    ],
    redFlags: ["Many unrelated senders, payment references like 'invoice'", "Two fraud reports received from remitting banks", "Shared device fingerprint", "Funds exit same day"],
    questions: ["Is the customer complicit or exploited?", "Which linked accounts share the device?", "What fraud recovery steps apply?"],
    recommended: "escalate",
    rationale: "Strong mule indicators and fraud reports. Restrict, escalate, notify fraud team and review linked accounts.",
  },
];

/* --------------------------------------------------------- KNOWLEDGE CENTRE */

export type Topic = {
  slug: string;
  term: string;
  category: "Glossary" | "Regulation" | "Sanctions" | "Concept";
  def: string;
  explanation: string[];
  example: string;
  related: string[];
};

export const topics: Topic[] = [
  { slug: "fatf-recommendations", term: "FATF Recommendations", category: "Regulation", def: "The 40 international standards set by the Financial Action Task Force to combat money laundering, terrorist financing and proliferation financing.", explanation: ["FATF is an intergovernmental body that sets standards and assesses countries through mutual evaluations.", "Key recommendations include R.1 (risk-based approach), R.10 (customer due diligence), R.12 (PEPs), R.16 (wire transfers) and R.20 (suspicious transaction reporting).", "Jurisdictions with strategic deficiencies may be placed under increased monitoring (the 'grey list')."], example: "A bank applies EDD to customers linked to a jurisdiction on the FATF grey list, in line with R.19.", related: ["pmla", "cdd-edd", "pep"] },
  { slug: "pmla", term: "PMLA (India)", category: "Regulation", def: "The Prevention of Money Laundering Act, 2002 — India's primary anti-money laundering statute.", explanation: ["PMLA defines the offence of money laundering and empowers the Enforcement Directorate to investigate and attach proceeds of crime.", "The PML (Maintenance of Records) Rules require reporting entities to verify clients, maintain records and report to FIU-IND.", "Reports include STRs, CTRs, cross-border wire transfer reports and counterfeit currency reports."], example: "A payment aggregator registers with FIU-IND and files STRs through the FINnet portal.", related: ["rbi-aml", "str-vs-ctr", "fatf-recommendations"] },
  { slug: "rbi-aml", term: "RBI AML Guidelines", category: "Regulation", def: "The Reserve Bank of India's KYC Master Direction and related circulars governing AML/CFT controls at regulated entities.", explanation: ["Covers customer acceptance policy, customer identification procedures, risk management and monitoring.", "Requires risk categorisation and periodic KYC updation based on risk.", "Permits Video-based Customer Identification Process (V-CIP) subject to safeguards."], example: "A bank updates KYC for high-risk customers at least every two years.", related: ["pmla", "cdd-edd", "ubo"] },
  { slug: "ofac", term: "OFAC", category: "Sanctions", def: "The US Treasury's Office of Foreign Assets Control, which administers and enforces US economic and trade sanctions.", explanation: ["Maintains the Specially Designated Nationals (SDN) list and other lists.", "The 50% rule blocks entities owned 50% or more, in aggregate, by blocked persons.", "US dollar clearing can bring non-US transactions within OFAC's reach."], example: "A payment is rejected because the beneficiary company is 60% owned by an SDN.", related: ["un-sanctions", "pep"] },
  { slug: "un-sanctions", term: "UN Sanctions", category: "Sanctions", def: "Measures imposed by the UN Security Council, binding on all member states, including asset freezes and travel bans.", explanation: ["Implemented nationally — e.g. through the Unlawful Activities (Prevention) Act in India.", "The UN Consolidated List includes individuals and entities across multiple regimes.", "Firms must freeze assets without delay on a confirmed match."], example: "A screening match against the UN 1267 list triggers an immediate freeze and report.", related: ["ofac", "fatf-recommendations"] },
  { slug: "cdd-edd", term: "CDD and EDD", category: "Concept", def: "Customer Due Diligence identifies and verifies customers; Enhanced Due Diligence applies additional measures for higher risk.", explanation: ["CDD covers identity, beneficial ownership, and the purpose and nature of the relationship.", "EDD may include source of wealth corroboration, senior management approval and more frequent reviews.", "Simplified due diligence is possible for demonstrably low-risk situations."], example: "A foreign PEP opening an account must provide evidence of source of wealth and be approved by senior management.", related: ["sof-vs-sow", "pep", "ubo"] },
  { slug: "str-vs-ctr", term: "STR vs CTR", category: "Concept", def: "A Suspicious Transaction Report is filed when suspicion is formed; a Cash Transaction Report is filed automatically above a cash threshold.", explanation: ["STRs are based on judgement and have no minimum value.", "CTRs are threshold-based — in India, cash transactions above ₹10 lakh or integrally connected series.", "Customers must never be told an STR has been filed (no tipping off)."], example: "Structured deposits of ₹9.5 lakh each may not trigger a CTR individually but should prompt an STR.", related: ["pmla", "transaction-monitoring"] },
  { slug: "sof-vs-sow", term: "Source of Funds vs Source of Wealth", category: "Concept", def: "Source of funds is the origin of the specific money in a transaction; source of wealth is how a customer built their total net worth.", explanation: ["SoF answers 'where did this money come from?' — e.g. sale of a property.", "SoW answers 'how did this person become wealthy?' — e.g. inheritance, business ownership.", "Both are central to EDD for PEPs and high-net-worth clients."], example: "A $2M deposit's SoF is a share sale; the client's SoW is 20 years as a company founder.", related: ["cdd-edd", "pep"] },
  { slug: "ubo", term: "UBO", category: "Glossary", def: "Ultimate Beneficial Owner — the natural person who ultimately owns or controls a customer or on whose behalf a transaction is conducted.", explanation: ["Typically identified at 25% ownership, or lower thresholds in higher-risk cases.", "Where no one meets the threshold, identify who exercises control, then senior managing officials.", "Complex structures, nominee shareholders and trusts require careful look-through."], example: "A company owned via two holding entities is traced to an individual holding 40% indirectly.", related: ["cdd-edd", "rbi-aml"] },
  { slug: "pep", term: "PEP", category: "Glossary", def: "Politically Exposed Person — an individual entrusted with a prominent public function, plus their family members and close associates.", explanation: ["Foreign PEPs require EDD; domestic PEPs are treated on a risk basis.", "Risk derives from potential for bribery and corruption, not wrongdoing itself.", "Firms should determine when a former PEP can be declassified."], example: "A state-owned enterprise CEO is classified as a PEP and reviewed annually.", related: ["cdd-edd", "sof-vs-sow"] },
  { slug: "transaction-monitoring", term: "Transaction Monitoring", category: "Concept", def: "The ongoing review of customer transactions to detect activity inconsistent with their profile or indicative of financial crime.", explanation: ["Combines rule-based scenarios and behavioural or machine-learning models.", "Alerts are triaged, investigated and either closed with rationale or escalated.", "Models must be tuned, tested and governed."], example: "A rule flags accounts where more than 90% of inbound funds leave within 24 hours.", related: ["str-vs-ctr", "structuring"] },
  { slug: "structuring", term: "Structuring", category: "Glossary", def: "Breaking transactions into smaller amounts to avoid reporting thresholds or detection.", explanation: ["Also called 'smurfing' when multiple people are used.", "Structuring can be an offence even if the funds are legitimate in some jurisdictions."], example: "Daily deposits of ₹9.9 lakh across different branches.", related: ["str-vs-ctr", "transaction-monitoring"] },
  { slug: "tipping-off", term: "Tipping Off", category: "Glossary", def: "Disclosing to a customer or third party that a suspicious report has been or may be filed.", explanation: ["Prohibited in most regimes because it can prejudice investigations.", "Staff should handle customer questions carefully during reviews."], example: "A relationship manager tells a client their account is 'under FIU investigation' — this is tipping off.", related: ["str-vs-ctr", "pmla"] },
];

export const knowledge = topics.map((t) => ({ term: t.term, def: t.def }));

/* ----------------------------------------------------------------- SEARCH */

export type SearchItem = { title: string; type: string; to: string };

export const searchIndex: SearchItem[] = [
  ...news.map((n) => ({ title: n.title, type: "AML News", to: `/news/${n.slug}` })),
  ...modules.map((m) => ({ title: m.title, type: "Learning", to: `/learning/${m.slug}` })),
  ...quizzes.map((q) => ({ title: q.title, type: "Quiz", to: `/quizzes/${q.slug}` })),
  ...mockTests.map((t) => ({ title: t.title, type: "Mock Test", to: `/mock-tests/${t.slug}` })),
  ...caseStudies.map((c) => ({ title: `${c.title} — ${c.tag}`, type: "Case Study", to: `/case-studies/${c.slug}` })),
  ...topics.map((k) => ({ title: k.term, type: "Knowledge Centre", to: `/knowledge-centre/${k.slug}` })),
];

export function searchContent(query: string): SearchItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return searchIndex.filter((i) => i.title.toLowerCase().includes(q) || i.type.toLowerCase().includes(q));
}

export function scoreAnswers(questions: Question[], answers: Record<string, number>) {
  return questions.reduce((s, q) => s + (answers[q.id] === q.answer ? 1 : 0), 0);
}
