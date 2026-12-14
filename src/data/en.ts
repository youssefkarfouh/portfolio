// English content. French lives in fr.ts and mirrors this shape exactly.
// Items marked `TODO(youssef)` are guesses or placeholders to confirm.

export const profile = {
  name: "Youssef Karfouh",
  role: "Full-Stack Developer",
  focus: "Front-end focused",
  location: "Casablanca, Morocco",
  email: "youssefkarfouh7@gmail.com",
  linkedin: "https://www.linkedin.com/in/youssefkarfouh",
  github: "https://github.com/youssefkarfouh",
  // CV served from /public/youssef-karfouh-cv.pdf (currently the French CV). Set to null to hide the button.
  cvUrl: "/youssef-karfouh-cv.pdf" as string | null,
  company: "Peaqock Financials",
  available: true, // TODO(youssef): set to false if you are not open to new opportunities
  headline:
    "I build fast, reliable interfaces for complex B2B platforms, from trade marketplaces to fintech tools.",
  // Big serif statement in the hero. Each line is revealed word by word.
  heroLines: ["I turn complex business rules", "into interfaces that", "feel simple and fast."],
  philosophy:
    "I treat frontend development as a balance of performance, scalable architecture, and clean, maintainable code, with a strong focus on intuitive interfaces and seamless user experiences.",
  intro:
    "5+ years shipping production web apps with Angular, React and Next.js. Today I work across the stack, pairing a strong front-end craft with Java and Spring Boot on the back end.",
  about: [
    "Since 2023 I've been a developer at Peaqock Financials, where I contribute to the Africa Trade Gateway (ATG) ecosystem initiated by Afreximbank: a family of B2B platforms for trade, investment and logistics used in production across the continent.",
    "I care about clean architecture, predictable state, and interfaces that stay simple even when the business rules are not: permissions, multi-step onboarding, payments, workflows and real-time data.",
    "I hold a Master's in Big Data & Cloud Computing, and I'm growing into full-stack work with Java, Spring Boot, PostgreSQL and Docker.",
  ],
  stats: [
    { value: "5+", label: "years of experience" },
    { value: "7", label: "production platforms" },
    { value: "1,200+", label: "commits on these projects" },
  ],
  languages: ["Arabic (native)", "French (professional)", "English (B2, IELTS)"],
};

export const principles: { title: string; body: string; art: "layers" | "graph" | "pulse" }[] = [
  {
    title: "Architecture first",
    body: "Structure, state and data flow before pixels. Code that the next developer can read and extend.",
    art: "layers",
  },
  {
    title: "Secure by design",
    body: "Security is planned with the architecture, not added at the end: protected data, controlled access and safe defaults at every layer.",
    art: "graph",
  },
  {
    title: "Performance as a feature",
    body: "Fast loads, lean code and smooth interactions are designed in from the start, then measured and refined as the product grows.",
    art: "pulse",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Front-end",
    items: [
      "TypeScript",
      "React",
      "Next.js (App Router, RSC)",
      "Angular 14–20",
      "RxJS",
      "Tailwind CSS",
      "SCSS",
      "Ant Design",
      "NG-ZORRO",
      "PrimeNG",
      "React Flow",
      "ECharts",
    ],
  },
  {
    group: "State, APIs & security",
    items: [
      "TanStack Query",
      "Zustand",
      "REST",
      "SSE",
      "WebSocket",
      "Axios",
      "AWS Amplify",
      "Amazon Cognito",
      "JWT",
      "MFA / OTP",
      "SSO",
      "RBAC",
    ],
  },
  {
    group: "Back-end",
    items: ["Java", "Spring Boot", "PostgreSQL", "MySQL", "MongoDB", "Docker"],
  },
  {
    group: "Tooling",
    items: [
      "Git / GitHub",
      "Vite",
      "Vitest",
      "ESLint",
      "Postman",
      "Swagger",
      "Figma",
      "Jira",
      "Claude Code",
      "Cursor",
    ],
  },
];

export type Project = {
  name: string;
  tagline: string;
  stack: string[];
  period: string;
  highlights: string[];
  url?: string;
  short?: string; // abbreviation shown on the projects timeline
  // Screenshot in /public/screens as <name>-960.webp and <name>-1600.webp. Leave it out for a placeholder frame.
  screen?: string;
  // Platform logo in /public/logos, any colours: always shown as a one-colour ink mark.
  // Leave it out to show an empty placeholder tile. TODO(youssef): logos for RPA, COMESA.
  logo?: { src: string; dark?: boolean };
};

export const projects: Project[] = [
  {
    name: "ATG: Africa Trade Gateway",
    url: "https://www.atg.africa/",
    tagline: "The ecosystem's central platform, where African businesses find trade, investment and freight opportunities.",
    stack: ["React", "Angular", "TypeScript", "RxJS", "Ant Design"],
    period: "2023 – 2026",
    short: "ATG",
    logo: { src: "atg.svg" },
    screen: "atg",
    highlights: [
      "Onboarding from invitation to company verification, with role-based access (admin, entity, contributor, agent, subscriber) driven by the subscribed package.",
      "Trade & Investment Platform modules: tenders, FDI and finance opportunities, plus freight & logistics with intermodal routes, container tracking and map-based search.",
      "Subscriptions and billing (online and offline payment, e-vouchers, PDF invoices), with SSO account sync across the ecosystem's apps (ATEX, B2B Matchmaking).",
    ],
  },
  {
    name: "ATEX: Commodities Marketplace",
    tagline: "A B2B marketplace for African commodities.",
    stack: ["Next.js", "React", "AWS Amplify", "Cognito"],
    period: "2025 – 2026",
    url: "https://atex.africa",
    short: "ATEX",
    logo: { src: "atex.svg" },
    screen: "atex",
    highlights: [
      "AWS Amplify / Cognito auth with MFA, token refresh, password reset and SSO with the ATG portal.",
      "Back-office CMS with a rich-text editor for policies, compliance, partners and blog, rendered with Next.js Server Components.",
      "Permission-based back office for products, companies, quote requests, users, contacts and newsletters.",
    ],
  },
  {
    name: "Tradar: Trade Intelligence",
    url: "https://atg.tradar.africa/",
    tagline: "A trade-intelligence platform on African trade agreements, regulations and non-tariff measures.",
    stack: ["Angular", "TypeScript", "NG-ZORRO", "RxJS"],
    period: "2026",
    short: "Tradar",
    logo: { src: "tradar.svg" },
    screen: "tradar",
    highlights: [
      "Trade agreements module: create, edit and publish agreements with scope-based validation, supporting documents with PDF preview, and bulk CSV import with row-level error review.",
      "Regulation and non-tariff measure forms with country groups, a paginated authority tree and searchable legal-basis tables.",
      "Subscriber-only content, card payments (Stripe, then Mastercard Gateway), SSO, dynamic page titles and Google Tag Manager tracking.",
    ],
  },
  {
    name: "RPA: Bank Reconciliation",
    url: "https://rpa.peaqock.com/login",
    tagline: "A fintech tool that automates bank reconciliation workflows.",
    stack: ["React", "Zustand", "TanStack Query", "React Flow"],
    period: "2026",
    short: "RPA",
    highlights: [
      "Built the front end from scratch: architecture, state with Zustand and TanStack Query, Axios interceptors with token refresh.",
      "Visual workflow designer in React Flow with matching steps, approvals and conditional branches.",
      "Financial reporting (KPIs, match rates, discrepancies, PDF export), audit log, user & permission management and MFA/OTP.",
    ],
  },
  {
    name: "B2B Matchmaking",
    tagline: "Connects businesses across the ecosystem around deals.",
    stack: ["Angular", "RxJS", "SSE"],
    period: "2024",
    short: "B2B",
    highlights: [
      "Deals module: create, edit and share deals with selected companies, with attachments and comments.",
      "Matches and a company directory with advanced filters, plus an admin side with role-based permissions.",
      "Real-time chat and notifications over Server-Sent Events.",
    ],
  },
  {
    // TODO(youssef): not on the CV. Description inferred from commit messages; please confirm wording and stack.
    name: "COMESA Trade Negotiations",
    url: "https://comesa.peaqock.com/",
    tagline: "A platform for member states to negotiate trade-in-services offers.",
    stack: ["Angular", "i18n", "Charts"],
    period: "2023 – 2024",
    short: "COMESA",
    highlights: [
      "Offer and counter-offer flows, with admin actions such as creating offers on behalf of a country and finalizing them.",
      "Negotiation chat rooms with invitations, plus English, French and Arabic translation of offers and messages.",
      "Analytics dashboard with filterable stacked charts, and timezone-aware dates.",
    ],
  },
  {
    // TODO(youssef): not on the CV. Description inferred from commit messages; please confirm.
    name: "EAR Exchange Platform",
    tagline: "An internal platform for insurance and pension data exchange.",
    stack: ["Angular", "Bootstrap", "Docker"],
    period: "2026",
    short: "EAR",
    logo: { src: "acaps.svg" }, // assumed: commits add "logo images for ACAPS" to this app
    highlights: [
      "Upgraded the app from Angular 15 to 17 with a Node 20 Docker image, removing unused dependencies.",
      "Patched security vulnerabilities, including PDF.js CVE-2024-4367 and xlsx.",
      "Role-based dashboard data filtering, menu permissions, notifications and Excel exports.",
    ],
  },
];

export type Job = {
  role: string;
  company: string;
  /** Square logo in public/companies (96×96 WebP), shown before the company name. */
  logo?: string;
  period: string;
  summary: string;
  stack: string[];
};

export const experience: Job[] = [
  {
    role: "Front-End Developer",
    company: "Peaqock Financials",
    logo: "peaqock.webp",
    period: "Jan 2023 – Present",
    summary:
      "Building and maintaining B2B platforms for the Afreximbank-initiated Africa Trade Gateway ecosystem and fintech products, across Angular, React and Next.js.",
    stack: ["Angular", "React", "Next.js", "TypeScript", "AWS"],
  },
  {
    role: "Front-End Developer (Salesforce Pardot)",
    company: "BayBridgeDigital",
    logo: "baybridgedigital.webp",
    period: "Apr 2022 – Nov 2022",
    summary:
      "Responsive email templates compatible with Outlook, Gmail and Apple Mail, plus landing pages and lead-capture forms built from Figma designs.",
    stack: ["Pardot", "HTML", "CSS", "JavaScript"],
  },
  {
    role: "Front-End Developer",
    company: "Wibday",
    logo: "wibday.webp",
    period: "Aug 2021 – Mar 2022",
    summary:
      "Lifted campaign click-through rate by 25% with new responsive email templates, and built performance-focused pages for Goal.ma and Linformation.ma.",
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap"],
  },
  {
    role: "Web Integrator",
    company: "Mobiblanc",
    logo: "mobiblanc.webp",
    period: "Sep 2019 – Jul 2020",
    summary:
      "Turned Figma and InDesign mockups into functional, responsive interfaces with HTML, CSS, Bootstrap, JavaScript and jQuery, including pages and landing pages for inwi.ma, the digital portal of a major Moroccan telecom operator.",
    stack: ["HTML", "CSS", "Bootstrap", "JavaScript", "jQuery"],
  },
];

export const education = [
  {
    degree: "Master's in Big Data & Cloud Computing",
    school: "ENSET Mohammedia, Hassan II University",
    period: "2024 – 2026",
  },
  {
    degree: "Bachelor's in Java/JEE & Mobile Development",
    school: "FST Settat, Hassan I University",
    period: "2022 – 2023",
  },
  {
    // TODO(youssef): confirm the exact diploma name from ISGI.
    degree: "Specialized Technician Diploma in IT Development",
    school: "ISGI Casablanca (Institut Spécialisé de Gestion et d'Informatique)",
    period: "2017 – 2019",
  },
  {
    // TODO(youssef): add your stream (e.g. Physical Sciences) and school if you want them shown.
    degree: "Baccalaureate (high school diploma)",
    school: "Morocco",
    period: "2016 – 2017",
  },
];

export const ui = {
  nav: { home: "Home", experience: "Experience", projects: "Projects", contact: "Contact" },
  switchTo: { label: "FR", href: process.env.NEXT_PUBLIC_PREVIEW ? "fr.html" : "/fr", lang: "fr" },
  seeWork: "See my work",
  downloadCv: "Download CV",
  howIWork: "How I work",
  about: "About",
  experience: "Where I've Worked",
  education: "Education",
  projects: "Key Projects",
  projectsIntro:
    "Production platforms I've built at Peaqock Financials, most of them part of the Africa Trade Gateway ecosystem.",
  toolbox: "Tech Stack",
  contactTitle: "Let's work together",
  openToWork: "Open to new opportunities",
  contactText: "Full-stack and front-end roles, freelance projects and teams building serious products.",
  copyEmail: "Copy email",
  copied: "Copied to clipboard",
  linkedin: "Connect on LinkedIn",
  index: "Index",
  connect: "Connect",
  backToTop: "Back to top",
  screenshotOf: "Screenshot of",
};
