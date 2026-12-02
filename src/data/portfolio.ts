export interface SkillGroup {
  id: string;
  category: string;
  subtitle: string;
  items: string[];
}

export interface ProjectScreenshot {
  id: string;
  src: string;
  title: string;
  tag: string;
  caption: string;
  alt: string;
  highlights: string[];
  aspect: string;
}

export interface CertificationItem {
  issuer: string;
  title: string;
  date?: string;
  category: string;
}

export interface AchievementItem {
  title: string;
  badge: string;
  date?: string;
  description: string;
  featured: boolean;
  category: "competition" | "community";
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  distinction?: string;
  location?: string;
}

export interface LanguageItem {
  name: string;
  level: string;
  code: string;
}

export const PROFILE = {
  name: "MBARKI OUSSEMA",
  displayName: "Mbarki Oussema",
  monogram: "MO",
  roleTitle: "Computer Science Student · Software, Web & AI Applications",
  status: "3rd-Year Licence en Informatique at ISI Kef, Tunisia",
  pfePeriod: "February–May 2027",
  location: "Tunisia",
  about:
    "Third-year Computer Science student (Licence en Informatique) at the Institut Supérieur d'Informatique du Kef (ISI Kef), focused on software development, modern web engineering, and applications integrating artificial intelligence. Curious, autonomous, and team-oriented, I am actively seeking a Final Year Project (PFE) internship for February–May 2027 to contribute to concrete, high-impact engineering projects.",
  contact: {
    phoneDisplay: "+216 92 425 218",
    phoneHref: "tel:+21692425218",
    email: "mbarkioussema30@gmail.com",
    emailHref: "mailto:mbarkioussema30@gmail.com",
    linkedin: "https://www.linkedin.com/in/mbarki-oussema-450519387/",
    github: "https://github.com/mbarkioussema30-a11y",
  },
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    category: "Languages",
    subtitle: "Core programming & querying",
    items: ["Python", "Java", "C", "JavaScript", "TypeScript", "PHP", "SQL", "PL/SQL"],
  },
  {
    id: "web",
    category: "Web Development",
    subtitle: "Frontend & backend frameworks",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Django"],
  },
  {
    id: "data-ai",
    category: "Data & AI",
    subtitle: "Analysis, ML & LLM workflows",
    items: ["NumPy", "Pandas", "Machine Learning", "Prompt Engineering"],
  },
  {
    id: "databases",
    category: "Databases",
    subtitle: "Relational modeling & storage",
    items: ["SQLite", "SQL", "PL/SQL"],
  },
  {
    id: "tools",
    category: "Developer Tools",
    subtitle: "Version control & environments",
    items: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "XAMPP"],
  },
  {
    id: "systems",
    category: "Systems & Foundations",
    subtitle: "Infrastructure & security",
    items: ["Linux", "Networks", "Cryptography"],
  },
];

export const BANKAI_PROJECT = {
  id: "bankai",
  badge: "Flagship Hackathon Project",
  title: "BankAI — Neuro-Symbolic AI Platform for Banking & Insurance",
  context:
    "Built in a hackathon setting for banking and insurance workflows: credit dossier validation, fraud detection, and claims processing.",
  problem:
    "Credit underwriting and insurance claims review require analysts to inspect multilingual documents, verify dense regulatory and policy clauses, evaluate fraud signals, and justify every decision with strict auditability.",
  solution:
    "An end-to-end neuro-symbolic AI platform unifying deterministic DMN underwriting rules, multilingual OCR document intelligence, NLP email triage, multi-hop Knowledge Graph exploration, citation-grounded correspondence drafting, and SHA-256 tamper-evident auditing.",
  systemCapabilities: [
    "End-to-end credit underwriting backed by 11 auditable DMN rules and exact integer millime arithmetic",
    "Multilingual OCR document intelligence (fra / ara / eng) via Tesseract + Poppler with template anchor verification",
    "Sub-50 ms NLP email and claims triage with calibrated probabilities and CIN / RIB / policy entity extraction",
    "Interactive 3-View Knowledge Graph Explorer (User Case KG, Canonical System KG, Final RAG Context KG)",
    "Citation-grounded correspondence drafting for client and regulatory communications",
    "50-MCQ & Q&A benchmarking (KG + Hybrid GraphRAG vs. LLM Baseline) with MRM gating and SHA-256 audit ledger",
  ],
  myContributions: [
    "Contributed to the frontend engineering of the AI platform for dossier validation, fraud detection, and claims workflows",
    "Designed a hybrid SSR/Client frontend architecture using strict TypeScript with real-time backend data integration",
    "Built the interactive 2D Knowledge Graph visualization allowing analysts to inspect case nodes, policy clauses, and entity links",
    "Created interfaces for Model Risk Management (MRM) metrics, probability distributions, and document confidence scores",
    "Implemented audit and traceability views featuring SHA-256 hash verification and multilingual document upload/analysis",
  ],
  frontendStack: ["TypeScript", "React", "Hybrid SSR/Client", "2D Knowledge Graph UI", "MRM & Audit Views"],
  ecosystemStack: [
    "Python",
    "Go",
    "Rust",
    "Neo4j",
    "SQLite",
    "Tesseract OCR",
    "GraphRAG",
    "DMN Rules",
    "SHA-256 Ledger",
  ],
  keyConcepts: [
    "Neuro-Symbolic AI",
    "Knowledge Graph Exploration",
    "Multilingual OCR Intelligence",
    "Model Risk Management (MRM)",
    "SHA-256 Tamper-Evident Auditability",
    "Human-in-the-Loop (HITL) Escalation",
  ],
  screenshots: [
    {
      id: "review",
      src: "/assets/projects/bankai-application-review.jpg",
      title: "Application Review & Underwriting Desk",
      tag: "Core Workspace",
      caption:
        "Real-time credit underwriting view displaying DTI calculation, approval probability, fraud risk, multilingual OCR clearance (89.5%), 50-Q case score (90.0%), and live application submission alerts.",
      alt: "BankAI Admin Application Review dashboard showing applicant sara cherif, credit metrics, OCR document validation, and real-time notification",
      highlights: ["Case APP-2026-8502", "OCR 89.5% Confidence", "50-Q Score 90.0% (45/50)"],
      aspect: "1280 / 988",
    },
    {
      id: "kg",
      src: "/assets/projects/bankai-knowledge-graph.jpg",
      title: "Synthesis Knowledge Graph (2D Explorer)",
      tag: "Graph Visualization",
      caption:
        "Interactive 2D Knowledge Graph mapping Case, Customer, Account, PolicyClause, ReferenceForm, and PolicyThreshold nodes with Ctrl+K entity search, bridge controls, and minimap navigation.",
      alt: "BankAI Synthesis Knowledge Graph 2D View displaying 10 connected nodes for Case APP-2026-8502 including PolicyClause and PolicyThreshold entities",
      highlights: ["10-Node Synthesis Graph", "GOVERNED_BY & Policy Links", "Ctrl+K Entity Search"],
      aspect: "1280 / 1006",
    },
    {
      id: "benchmark",
      src: "/assets/projects/bankai-benchmarking-audit.jpg",
      title: "50-Q Benchmarking & SHA-256 Audit Ledger",
      tag: "MRM & Traceability",
      caption:
        "Per-application evaluation history tracking accuracy and confidence alongside a tamper-evident chained SHA-256 audit ledger verifying DENY and ESCALATE_HITL decisions.",
      alt: "BankAI Benchmarking 50Q tab showing Score History over Applications and Tamper-Evident SHA-256 Audit Ledger with Chain valid (15)",
      highlights: ["Chain Valid (15 Entries)", "Accuracy & Confidence Logs", "SHA-256 Hash Chain"],
      aspect: "1280 / 991",
    },
    {
      id: "login",
      src: "/assets/projects/bankai-portal-login.png",
      title: "BankAI Role-Based Portal Entry",
      tag: "Authentication UI",
      caption:
        "Clean authentication gateway routing applicants to the credit submission portal and risk analysts to the Admin Review Desk.",
      alt: "BankAI Portal sign-in screen with email and password authentication for Applicant User and Admin Dashboard",
      highlights: ["Applicant & Admin Routing", "Clean Form Validation", "Unified Portal Entry"],
      aspect: "1200 / 990",
    },
  ] satisfies ProjectScreenshot[],
} as const;

export const GITHUB_EXPLORER_PROJECT = {
  id: "github-profile-explorer",
  badge: "Public Full-Stack Web App",
  title: "GitHub Profile Explorer",
  subtitle: "Application Web Django",
  description:
    "A responsive Django web application built to search, inspect, and manage developer profiles through the GitHub API, backed by SQLite persistence and full CRUD workflows.",
  highlights: [
    "Real-time GitHub profile lookup and inspection powered by the GitHub API",
    "Complete CRUD system with relational persistence in SQLite",
    "Responsive interface featuring pagination, data visualization, and dark mode",
  ],
  technologies: ["Python", "Django", "SQLite", "HTML", "CSS", "GitHub API"],
  repoUrl: "https://github.com/mbarkioussema30-a11y/github-profile-explorer",
  ctaLabel: "View on GitHub",
} as const;

export const EDUCATION: EducationItem[] = [
  {
    institution: "Institut Supérieur d'Informatique du Kef (ISI Kef)",
    degree: "Licence en Informatique",
    period: "2024 – Present",
    location: "El Kef, Tunisia",
  },
  {
    institution: "Lycée Wafa, Ghazela, Ariana",
    degree: "Baccalauréat en Mathématiques",
    period: "2024",
    distinction: "Mention Bien",
    location: "Ariana, Tunisia",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    issuer: "AWS Academy",
    title: "Cloud Foundations Training Badge",
    date: "December 2026",
    category: "Cloud",
  },
  {
    issuer: "IBM SkillsBuild",
    title: "Introduction to Data Concepts",
    date: "November 2026",
    category: "Data",
  },
  {
    issuer: "NVIDIA",
    title: "Building LLM Applications With Prompt Engineering",
    category: "AI & LLMs",
  },
  {
    issuer: "EF SET",
    title: "English Certificate — Level B2",
    category: "Language",
  },
  {
    issuer: "SECURINETS – ISI Kef",
    title: "Linux Fundamentals Workshop — The Linux Dungeon",
    date: "November 2026",
    category: "Systems",
  },
];

export const TRAINING_WORKSHOPS = [
  {
    organization: "Club Mosaïque – ISI Kef",
    title: "Practical Python & Data Science Workshop",
    description:
      "Hands-on training focused on data analysis workflows and Machine Learning fundamentals.",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "GDSC ISIK Hackathon",
    badge: "1st Place",
    description:
      "Awarded first place at the hackathon organized by GDSC ISIK for designing and building a technical team solution.",
    featured: true,
    category: "competition",
  },
  {
    title: "SECURINETS Cryptography CTF",
    badge: "1st Place (2×)",
    date: "November 2026",
    description:
      "Secured first place in two Capture The Flag competitions organized by SECURINETS centered on cryptography challenges.",
    featured: true,
    category: "competition",
  },
  {
    title: "CyberSicca Hackathon",
    badge: "Participant",
    description:
      "Participated in a competitive hackathon focused on cryptography and cybersecurity.",
    featured: false,
    category: "competition",
  },
  {
    title: "Club Mosaïque",
    badge: "Media Pole Member",
    description:
      "Active member of the media team at Club Mosaïque, supporting technical events and student community communication.",
    featured: false,
    category: "community",
  },
  {
    title: "Club IDER & Scouts",
    badge: "Charity Organizer",
    description:
      "Organized a community charity initiative during Ramadan in collaboration with the Scouts.",
    featured: false,
    category: "community",
  },
];

export const LANGUAGES: LanguageItem[] = [
  { name: "Arabic", level: "Native", code: "AR" },
  { name: "French", level: "Good proficiency", code: "FR" },
  { name: "English", level: "B2 (EF SET)", code: "EN" },
  { name: "Italian", level: "Intermediate", code: "IT" },
];

export const PFE_FOCUS_AREAS = [
  "Software Engineering",
  "Full-Stack Web Development",
  "AI & Machine Learning",
  "Data & AI-Integrated Apps",
  "Technical Problem Solving",
  "Networks & Cryptography",
] as const;
