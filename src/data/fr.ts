// French content. Mirrors en.ts exactly; most wording comes straight from the French CV.
// TODO(youssef): the hero line, principles and UI labels are new copy. Please review them.
import * as en from "./en";

export const profile: typeof en.profile = {
  ...en.profile,
  role: "Développeur Full-Stack",
  focus: "Orienté front-end",
  location: "Casablanca, Maroc",
  headline:
    "Je conçois des interfaces rapides et fiables pour des plateformes B2B complexes, du commerce international à la fintech.",
  heroLines: ["Je transforme des règles", "métier complexes", "en interfaces", "simples et rapides."],
  philosophy:
    "Je conçois le développement front-end comme un équilibre entre performance, architecture évolutive et code propre et maintenable, avec une attention particulière portée aux interfaces intuitives et à une expérience utilisateur fluide.",
  intro:
    "Plus de 5 ans à livrer des applications web en production avec Angular, React et Next.js. Aujourd'hui je travaille sur toute la stack, avec un vrai savoir-faire front-end et Java / Spring Boot côté back.",
  about: [
    "Depuis 2023 chez Peaqock Financials, je contribue à l'écosystème Africa Trade Gateway (ATG), initié par Afreximbank : une famille de plateformes B2B pour le commerce, l'investissement et la logistique, en production à travers le continent.",
    "Je tiens à la qualité du code, à une gestion d'état prévisible et à des interfaces qui restent simples même quand les règles métier ne le sont pas : permissions, parcours multi-étapes, paiements, workflows et données temps réel.",
    "Titulaire d'un Master Big Data & Cloud Computing, j'évolue vers le full-stack avec Java, Spring Boot, PostgreSQL et Docker.",
  ],
  stats: [
    { value: "5+", label: "ans d'expérience" },
    { value: "7", label: "plateformes en production" },
    { value: "1 200+", label: "commits sur ces projets" },
  ],
  languages: ["Arabe (langue maternelle)", "Français (professionnel)", "Anglais (B2, IELTS)"],
};

export const principles: typeof en.principles = [
  {
    ...en.principles[0],
    title: "L'architecture d'abord",
    body: "Structure, état et flux de données avant les pixels. Du code que le prochain développeur peut lire et faire évoluer.",
  },
  {
    ...en.principles[1],
    title: "Sécurisé dès la conception",
    body: "La sécurité se pense dès l'architecture, pas à la fin : données protégées, accès maîtrisés et choix sûrs par défaut à chaque couche.",
  },
  {
    ...en.principles[2],
    title: "La performance comme fonctionnalité",
    body: "Chargements rapides, code léger et interactions fluides sont pensés dès le départ, puis mesurés et affinés à mesure que le produit évolue.",
  },
];

const groups = ["Front-end", "État, API & sécurité", "Back-end", "Outils"];
export const skills: typeof en.skills = en.skills.map((g, i) => ({ ...g, group: groups[i] }));

const projectText: Pick<en.Project, "name" | "tagline" | "highlights">[] = [
  {
    name: "ATG : Africa Trade Gateway",
    tagline:
      "La plateforme centrale de l'écosystème, où les entreprises africaines trouvent des opportunités de commerce, d'investissement et de fret.",
    highlights: [
      "Inscription de l'invitation à la vérification de l'entreprise, avec des accès par rôle (admin, entité, contributeur, agent, abonné) selon le package souscrit.",
      "Modules de la Trade & Investment Platform : appels d'offres, IDE et financement, plus fret et logistique avec routes intermodales, suivi de conteneurs et recherche sur carte.",
      "Souscriptions et facturation (paiement en ligne et hors ligne, e-vouchers, factures PDF), avec synchronisation SSO des comptes entre les applications de l'écosystème (ATEX, B2B Matchmaking).",
    ],
  },
  {
    name: "ATEX : marketplace de matières premières",
    tagline: "Une marketplace B2B de matières premières africaines.",
    highlights: [
      "Authentification AWS Amplify / Cognito avec MFA, refresh token, réinitialisation de mot de passe et SSO avec le portail ATG.",
      "CMS back-office avec éditeur rich text (politiques, conformité, partenaires, blog), rendu via les Server Components Next.js.",
      "Back-office avec contrôle d'accès par permissions : produits, entreprises, demandes de devis, utilisateurs, contacts et newsletters.",
    ],
  },
  {
    name: "Tradar : intelligence commerciale",
    tagline: "Une plateforme de veille sur les accords commerciaux, réglementations et mesures non tarifaires en Afrique.",
    highlights: [
      "Module d'accords commerciaux : création, modification et publication avec validation selon la portée, pièces justificatives avec aperçu PDF, et import CSV en masse avec revue des erreurs ligne par ligne.",
      "Formulaires de réglementations et de mesures non tarifaires avec groupes de pays, arbre d'autorités paginé et tables de bases légales avec recherche.",
      "Contenu réservé aux abonnés, paiement par carte (Stripe, puis Mastercard Gateway), SSO, titres de page dynamiques et suivi Google Tag Manager.",
    ],
  },
  {
    name: "RPA : rapprochement bancaire",
    tagline: "Un outil fintech qui automatise les workflows de rapprochement bancaire.",
    highlights: [
      "Front-end construit de zéro : architecture, état avec Zustand et TanStack Query, intercepteurs Axios avec refresh token.",
      "Designer visuel de workflows avec React Flow : étapes de matching, d'approbation et branchements conditionnels.",
      "Reporting financier (KPI, taux de matching, écarts, export PDF), journal d'audit, gestion des utilisateurs et permissions, MFA/OTP.",
    ],
  },
  {
    name: "B2B Matchmaking",
    tagline: "Met en relation les entreprises de l'écosystème autour de deals.",
    highlights: [
      "Module de deals : création, modification et partage avec des entreprises choisies, avec pièces jointes et commentaires.",
      "Matches et annuaire d'entreprises avec filtres avancés, plus un espace admin avec permissions par rôle.",
      "Chat et notifications en temps réel via Server-Sent Events.",
    ],
  },
  {
    name: "COMESA : négociations commerciales",
    tagline: "Une plateforme où les États membres négocient des offres de commerce de services.",
    highlights: [
      "Flux d'offres et de contre-offres, avec des actions admin comme la création d'offres pour le compte d'un pays et leur finalisation.",
      "Salons de discussion avec invitations, et traduction des offres et messages en anglais, français et arabe.",
      "Dashboard analytique avec graphiques filtrables et dates sensibles au fuseau horaire.",
    ],
  },
  {
    name: "EAR Exchange Platform",
    tagline: "Une plateforme interne d'échange de données d'assurance et de prévoyance.",
    highlights: [
      "Migration d'Angular 15 à 17 avec une image Docker Node 20, et suppression des dépendances inutilisées.",
      "Correction de failles de sécurité, dont PDF.js CVE-2024-4367 et xlsx.",
      "Filtrage des données du dashboard par rôle, permissions du menu, notifications et exports Excel.",
    ],
  },
];
export const projects: en.Project[] = en.projects.map((p, i) => ({ ...p, ...projectText[i] }));

const jobText: Pick<en.Job, "role" | "period" | "summary">[] = [
  {
    role: "Développeur Front-End",
    period: "Janv. 2023 – Aujourd'hui",
    summary:
      "Conception et maintenance de plateformes B2B pour l'écosystème Africa Trade Gateway initié par Afreximbank, et de produits fintech, en Angular, React et Next.js.",
  },
  {
    role: "Développeur Front-End (Salesforce Pardot)",
    period: "Avr. 2022 – Nov. 2022",
    summary:
      "Templates d'e-mails responsives compatibles Outlook, Gmail et Apple Mail, landing pages et formulaires de capture de leads à partir de maquettes Figma.",
  },
  {
    role: "Développeur Front-End",
    period: "Août 2021 – Mars 2022",
    summary:
      "+25 % de taux de clics sur les campagnes grâce à de nouveaux templates d'e-mails, et pages optimisées pour Goal.ma et Linformation.ma.",
  },
  {
    role: "Intégrateur Web",
    period: "Sept. 2019 – Juil. 2020",
    summary:
      "Intégration de maquettes Figma et InDesign en interfaces responsives et fonctionnelles (HTML, CSS, Bootstrap, JavaScript, jQuery), dont les pages et landing pages d'inwi.ma, portail digital d'un grand opérateur télécom marocain.",
  },
];
export const experience: en.Job[] = en.experience.map((j, i) => ({ ...j, ...jobText[i] }));

export const education: typeof en.education = [
  {
    degree: "Master Big Data & Cloud Computing",
    school: "ENSET Mohammedia, Université Hassan II",
    period: "2024 – 2026",
  },
  {
    degree: "Licence Développement Java/JEE et Applications Mobiles",
    school: "FST Settat, Université Hassan I",
    period: "2022 – 2023",
  },
  {
    degree: "Diplôme de Technicien Spécialisé en Développement Informatique",
    school: "ISGI Casablanca (Institut Spécialisé de Gestion et d'Informatique)",
    period: "2017 – 2019",
  },
  {
    degree: "Baccalauréat",
    school: "Maroc",
    period: "2016 – 2017",
  },
];

export const ui: typeof en.ui = {
  nav: { home: "Accueil", experience: "Expérience", projects: "Projets", contact: "Contact" },
  switchTo: { label: "EN", href: process.env.NEXT_PUBLIC_PREVIEW ? "index.html" : "/", lang: "en" },
  seeWork: "Voir mes projets",
  downloadCv: "Télécharger le CV",
  howIWork: "Ma façon de travailler",
  about: "À propos",
  experience: "Expériences",
  education: "Formation",
  projects: "Projets clés",
  projectsIntro:
    "Des plateformes en production réalisées chez Peaqock Financials, pour la plupart au sein de l'écosystème Africa Trade Gateway.",
  toolbox: "Stack technique",
  contactTitle: "Travaillons ensemble",
  openToWork: "Ouvert à de nouvelles opportunités",
  contactText: "Postes full-stack et front-end, missions freelance et équipes qui construisent des produits sérieux.",
  copyEmail: "Copier l'e-mail",
  copied: "Copié !",
  linkedin: "Me rejoindre sur LinkedIn",
  index: "Sommaire",
  connect: "Contact",
  backToTop: "Retour en haut",
  screenshotOf: "Capture d'écran de",
};
