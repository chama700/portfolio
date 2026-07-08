/**
 * Single source of truth for all portfolio content.
 * Editing copy, links, projects or skills happens here — components stay generic.
 */

export const SITE = {
  name: "Chaymae Bella Mkadem",
  firstName: "Chaymae",
  role: "Software Engineer",
  roles: [
    "Software Engineer",
    "Magento Developer",
    "PHP Developer",
    "Full Stack Developer",
  ],
  headline:
    "Building scalable enterprise e-commerce solutions with modern web technologies.",
  url: "https://chaymaebellamkadem.com",
  email: "chaymaebllamkadem@gmail.com",
  phone: "+212693570440",
  phoneHref: "+212693570440",
  location: "Fès, Morocco",
  availability: "Open to remote international opportunities",
  resume: "/resume.pdf",
  socials: {
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/",
  },
} as const;

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "services", label: "Services" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
] as const;

/** Headline metrics shown as animated counters. */
export interface Stat {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}

export const STATS: Stat[] = [
  { label: "Years of experience", value: 3, suffix: "+" },
  { label: "Enterprise projects", value: 20, suffix: "+" },
  { label: "Technologies mastered", value: 25, suffix: "+" },
  { label: "Client satisfaction", value: 100, suffix: "%" },
];

export const ABOUT = {
  intro:
    "I'm a Software Engineer from Morocco specialized in enterprise e-commerce, where reliability, performance and clean architecture are not optional.",
  paragraphs: [
    "I currently work at Morocommerce — the Moroccan branch of Cartware GmbH (Germany) — where I design and ship enterprise-grade Magento solutions for international merchants. My focus is turning complex business requirements into maintainable, high-performance systems.",
    "My core strength is backend engineering: PHP, Magento internals, data modeling and performance optimization. I equally enjoy frontend work, crafting fast and accessible interfaces with modern tooling such as React, TailwindCSS and the Hyvä theme.",
    "In parallel, I'm pursuing a Master's degree in Software Engineering & Artificial Intelligence, constantly sharpening my ability to combine solid engineering fundamentals with modern technologies.",
  ],
  highlights: [
    "Enterprise Magento 1 & 2 architecture",
    "Backend engineering & performance tuning",
    "Full-stack delivery, from database to UI",
    "Software Engineering & AI (Master's, ongoing)",
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Experience                                                         */
/* ------------------------------------------------------------------ */

export interface ExperienceItem {
  company: string;
  location: string;
  role: string;
  type: string;
  period: string;
  current?: boolean;
  description: string;
  achievements: string[];
  stack: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Morocommerce",
    location: "Fès, Morocco · Cartware Group",
    role: "Software Engineer",
    type: "Full-time",
    period: "Apr 2023 — Present",
    current: true,
    description:
      "Moroccan engineering hub of Cartware GmbH, delivering enterprise e-commerce for German and international merchants. I own end-to-end development of Magento features and performance-critical modules.",
    achievements: [
      "Design and deliver enterprise Magento 2 features from specification to production for international B2B and B2C stores.",
      "Improve store performance and Core Web Vitals through backend profiling, caching strategies and Elasticsearch tuning.",
      "Build modern, fast storefronts with the Hyvä theme, TailwindCSS and Alpine.js, replacing heavier legacy front-ends.",
      "Refactor and modernize legacy modules, reducing technical debt and improving long-term maintainability.",
      "Collaborate asynchronously with German stakeholders, translating business needs into robust technical solutions.",
    ],
    stack: [
      "Magento 2",
      "PHP",
      "Hyvä",
      "TailwindCSS",
      "Alpine.js",
      "Elasticsearch",
      "Docker",
      "Git",
    ],
  },
  {
    company: "Cartware GmbH",
    location: "Germany · Remote",
    role: "Magento Developer",
    type: "Remote Internship",
    period: "Apr 2022 — Mar 2023",
    description:
      "German software company specialized in enterprise e-commerce. Joined the core engineering team remotely to build and maintain Magento solutions for demanding merchants.",
    achievements: [
      "Developed and maintained features across Magento 1 and Magento 2 codebases.",
      "Fixed production bugs and shipped feature development within a dockerized, Linux-based workflow.",
      "Optimized store performance and refactored code for readability and reliability.",
      "Worked with Elasticsearch, Composer and modern front-end tooling (KnockoutJS, Alpine.js, TailwindCSS, Hyvä).",
      "Contributed to TYPO3 projects alongside the Magento work.",
    ],
    stack: [
      "Magento 1",
      "Magento 2",
      "PHP",
      "Docker",
      "Linux",
      "Composer",
      "Git",
      "Elasticsearch",
      "KnockoutJS",
      "Alpine.js",
      "TYPO3",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Projects                                                           */
/* ------------------------------------------------------------------ */

export interface Project {
  title: string;
  category: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  /** Tailwind gradient classes used for the placeholder cover. */
  accent: string;
}

export const PROJECTS: Project[] = [
  {
    title: "Enterprise Magento Platforms",
    category: "E-commerce",
    description:
      "Production Magento 2 stores for international merchants: custom modules, checkout flows, ERP integrations and performance tuning for high-traffic catalogs.",
    tech: ["Magento 2", "PHP", "Elasticsearch", "Hyvä", "Docker"],
    featured: true,
    accent: "from-brand-600 to-brand-800",
  },
  {
    title: "Digital Asset Management (PFE)",
    category: "Full-Stack · Final Project",
    description:
      "End-of-studies project: a centralized platform to upload, organize, tag and distribute digital assets, with role-based access control and fast search.",
    tech: ["Laravel", "React", "MySQL", "REST API"],
    featured: true,
    accent: "from-brand-500 to-sky-500",
  },
  {
    title: "Laravel Business Application",
    category: "Backend",
    description:
      "A modular Laravel application with authentication, role management, RESTful APIs and a clean service-oriented architecture.",
    tech: ["Laravel", "PHP", "MySQL", "Blade"],
    accent: "from-rose-500 to-brand-700",
  },
  {
    title: "React SPA Dashboard",
    category: "Frontend",
    description:
      "A responsive single-page application with reusable components, data visualization and a polished, accessible UI built with modern React.",
    tech: ["React", "TypeScript", "TailwindCSS", "Vite"],
    accent: "from-sky-500 to-brand-600",
  },
  {
    title: "AI Experiment",
    category: "Artificial Intelligence",
    description:
      "Applied machine-learning project from my Master's studies: data preprocessing, model training and evaluation on a real-world dataset.",
    tech: ["Python", "scikit-learn", "Pandas", "Jupyter"],
    accent: "from-emerald-500 to-brand-600",
  },
  {
    title: "Open-Source & GitHub",
    category: "Open Source",
    description:
      "A collection of utilities, experiments and learning projects. Explore my repositories for code samples across the stack.",
    tech: ["PHP", "JavaScript", "TypeScript", "Python"],
    accent: "from-brand-700 to-brand-950",
  },
];

/* ------------------------------------------------------------------ */
/* Skills                                                             */
/* ------------------------------------------------------------------ */

export interface SkillGroup {
  category: string;
  icon: string; // lucide icon name, resolved in the component
  skills: { name: string; level: number }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Programming",
    icon: "Code2",
    skills: [
      { name: "PHP", level: 92 },
      { name: "JavaScript", level: 88 },
      { name: "TypeScript", level: 82 },
      { name: "Java", level: 75 },
      { name: "Python", level: 72 },
    ],
  },
  {
    category: "Frontend",
    icon: "Layout",
    skills: [
      { name: "React", level: 85 },
      { name: "TailwindCSS", level: 92 },
      { name: "Alpine.js / KnockoutJS", level: 84 },
      { name: "HTML & CSS", level: 95 },
      { name: "Bootstrap / jQuery", level: 82 },
    ],
  },
  {
    category: "Backend",
    icon: "Server",
    skills: [
      { name: "Magento 1 & 2", level: 90 },
      { name: "Laravel", level: 82 },
      { name: "Node.js / Express", level: 74 },
      { name: "REST APIs", level: 86 },
    ],
  },
  {
    category: "Databases",
    icon: "Database",
    skills: [
      { name: "MySQL", level: 90 },
      { name: "Elasticsearch", level: 82 },
      { name: "MongoDB / NoSQL", level: 72 },
      { name: "Oracle", level: 68 },
    ],
  },
  {
    category: "Tools & DevOps",
    icon: "Wrench",
    skills: [
      { name: "Git", level: 90 },
      { name: "Docker", level: 84 },
      { name: "Linux", level: 84 },
      { name: "Composer / Robo", level: 86 },
      { name: "Figma", level: 70 },
    ],
  },
];

/** Compact tech list used in the hero marquee. */
export const TECH_MARQUEE = [
  "Magento",
  "PHP",
  "Laravel",
  "React",
  "TypeScript",
  "TailwindCSS",
  "Docker",
  "Elasticsearch",
  "Hyvä",
  "Alpine.js",
  "MySQL",
  "Linux",
  "Node.js",
  "Git",
];

/* ------------------------------------------------------------------ */
/* Education                                                          */
/* ------------------------------------------------------------------ */

export interface EducationItem {
  degree: string;
  field: string;
  school: string;
  period: string;
  description?: string;
}

export const EDUCATION: EducationItem[] = [
  {
    degree: "Master's Degree (in progress)",
    field: "Software Engineering & Artificial Intelligence",
    school: "ENSA — National School of Applied Sciences",
    period: "2024 — 2026",
    description:
      "Advanced software engineering, distributed systems and applied AI / machine learning.",
  },
  {
    degree: "Higher Diploma of Technology (DUT)",
    field: "Embedded Systems",
    school: "Higher School of Technology (EST)",
    period: "2020 — 2022",
    description:
      "Embedded systems, electronics and low-level programming foundations.",
  },
  {
    degree: "Bachelor's Foundation Year",
    field: "Physical Sciences",
    school: "University",
    period: "2019 — 2020",
    description: "Mathematics, physics and scientific problem-solving.",
  },
];

/* ------------------------------------------------------------------ */
/* Services                                                           */
/* ------------------------------------------------------------------ */

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export const SERVICES: Service[] = [
  {
    title: "Magento Development",
    icon: "ShoppingCart",
    description:
      "Custom Magento 1 & 2 modules, checkout customization, ERP/API integrations and upgrades for enterprise stores.",
  },
  {
    title: "Backend Development",
    icon: "Server",
    description:
      "Robust PHP & Laravel backends: clean architecture, REST APIs, data modeling and secure business logic.",
  },
  {
    title: "Frontend Development",
    icon: "Layout",
    description:
      "Fast, accessible interfaces with React, TailwindCSS and Hyvä — pixel-accurate and responsive on every device.",
  },
  {
    title: "E-commerce Solutions",
    icon: "Store",
    description:
      "End-to-end online store delivery: catalog, payments, shipping, and conversion-focused UX for B2B and B2C.",
  },
  {
    title: "Website Maintenance",
    icon: "ShieldCheck",
    description:
      "Ongoing support, security patches, dependency upgrades and monitoring to keep your platform healthy.",
  },
  {
    title: "Performance Optimization",
    icon: "Gauge",
    description:
      "Profiling, caching, Elasticsearch tuning and Core Web Vitals improvements for faster, higher-converting stores.",
  },
];

/* ------------------------------------------------------------------ */
/* Languages                                                          */
/* ------------------------------------------------------------------ */

export interface Language {
  name: string;
  level: string;
  proficiency: number; // out of 100, for the meter
}

export const LANGUAGES: Language[] = [
  { name: "Arabic", level: "Native", proficiency: 100 },
  { name: "French", level: "Fluent", proficiency: 92 },
  { name: "English", level: "Professional", proficiency: 85 },
  { name: "German", level: "Basic / Learning", proficiency: 45 },
];

/* ------------------------------------------------------------------ */
/* Testimonials (placeholder)                                         */
/* ------------------------------------------------------------------ */

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Chaymae consistently delivers clean, reliable Magento code. She takes ownership of complex features and communicates clearly across time zones.",
    name: "Team Lead",
    title: "Cartware Group · Placeholder",
  },
  {
    quote:
      "A dependable engineer with a strong eye for performance. Our storefront got noticeably faster after her optimization work.",
    name: "Product Manager",
    title: "E-commerce Client · Placeholder",
  },
  {
    quote:
      "Great collaborator and fast learner. She bridges backend depth with real frontend craft — a rare and valuable combination.",
    name: "Senior Engineer",
    title: "Engineering Team · Placeholder",
  },
];
