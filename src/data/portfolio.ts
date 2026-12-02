/**
 * All portfolio content lives here. Components only render this data,
 * so updating text, links, projects or skills never requires touching JSX.
 */

const BASE = import.meta.env.BASE_URL;
const asset = (path: string) => `${BASE}${path.replace(/^\//, "")}`;

export const SITE = {
  name: "Chaymae Belamkadem",
  firstName: "Chaymae",
  role: "Full Stack Developer",
  stack: ["React", "Node.js", "Next.js", "PHP 8", "Magento 2"],
  tagline:
    "I build fast, well-crafted web applications and e-commerce platforms — from the database and APIs to the last pixel of the interface.",
  email: "chaymaebllamkadem@gmail.com",
  phone: "+212 693 570 440",
  whatsapp: "https://wa.me/212693570440",
  location: "Fès, Morocco",
  timezone: "GMT+1 · overlaps fully with European working hours",
  availability: "Available for freelance · 100% remote",
  photo: asset("images/chaymae.webp"),
  cv: asset("Chaymae_Belamkadem_CV_2026.pdf"),
  socials: {
    github: "https://github.com/chama700",
    linkedin: "https://www.linkedin.com/in/chaymaebelamkadem/",
  },
} as const;

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export const STATS = [
  { value: "4+", label: "Years of professional experience" },
  { value: "7", label: "International brands delivered" },
  { value: "6", label: "Studio websites shipped" },
  { value: "Bac+5", label: "Master's in Software Engineering" },
] as const;

export const ABOUT = {
  paragraphs: [
    "I'm a Full Stack Software Engineer based in Fès, Morocco, with a Master's degree in Software Engineering and Artificial Intelligence from ENSA Fès.",
    "Since 2022 I've worked fully remote with German development teams at Cartware GmbH, delivering e-commerce platforms for international brands such as Anita, Carhartt, Edwin, Gigaset, Komar, Ottzeus and Sportokay — custom Magento modules, REST API integrations, performance tuning and modern Hyvä storefronts.",
    "Alongside that, I design and build premium brand websites and storefronts with React, Next.js, Tailwind CSS and Framer Motion under my studio name, CraftCode.",
  ],
  remote: [
    {
      title: "100% remote since 2022",
      text: "Four years shipping production code with distributed German teams — async by default, on call when it matters.",
    },
    {
      title: "Agile & Git workflow",
      text: "Sprints, pull requests, code reviews and clear tickets. I plug into your tools: Jira, GitHub, GitLab, Slack, Teams.",
    },
    {
      title: "European hours",
      text: "Based in Morocco (GMT+1), so my day overlaps fully with clients in France, Germany, Belgium and Switzerland.",
    },
    {
      title: "Flexible engagement",
      text: "Long-term missions, fixed-scope projects or agency white-label work — full-time or part-time.",
    },
  ],
  languages: [
    { name: "Arabic", level: "Native" },
    { name: "French", level: "Fluent" },
    { name: "English", level: "Professional" },
    { name: "German", level: "A2 · Elementary" },
  ],
} as const;

export interface Service {
  icon: "layers" | "cart" | "sparkles" | "plug" | "gauge" | "server";
  title: string;
  text: string;
  tags: string[];
}

export const SERVICES: Service[] = [
  {
    icon: "layers",
    title: "Full stack web applications",
    text: "Business apps, dashboards and SaaS features built end to end: React front-ends, Node.js or PHP back-ends, REST APIs and a clean database model.",
    tags: ["React", "Node.js", "Express", "Laravel", "MongoDB", "MySQL"],
  },
  {
    icon: "cart",
    title: "Magento 2 & Adobe Commerce",
    text: "Custom modules, checkout and pricing logic, multi-store setups, Magento 1 → 2 migrations and long-term maintenance that keeps upgrade paths clean.",
    tags: ["Magento 2", "Adobe Commerce", "PHP 8", "Hyvä"],
  },
  {
    icon: "sparkles",
    title: "Premium storefronts & brand sites",
    text: "Responsive, animated websites and online stores that look like a design agency built them — fast, accessible and easy to hand over.",
    tags: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
  },
  {
    icon: "plug",
    title: "API & ERP integrations",
    text: "Reliable data flows between shops, CMSs and enterprise systems: products, orders, customers and stock kept in sync.",
    tags: ["REST APIs", "TYPO3", "ERP", "Webhooks"],
  },
  {
    icon: "gauge",
    title: "Performance optimisation",
    text: "Faster pages on high-traffic stores through query optimisation, indexing, full-page cache strategy and search tuning.",
    tags: ["MySQL", "Elasticsearch", "Caching", "Core Web Vitals"],
  },
  {
    icon: "server",
    title: "DevOps & maintenance",
    text: "Dockerised dev and production environments, dependency management, bug fixing, refactoring and code reviews.",
    tags: ["Docker", "Linux", "Git", "Composer", "Robo"],
  },
];

export interface Job {
  role: string;
  company: string;
  place: string;
  period: string;
  points: string[];
  tags: string[];
}

export const EXPERIENCE: Job[] = [
  {
    role: "Software Engineer — Full Stack Developer",
    company: "Morocommerce (Cartware GmbH group)",
    place: "Fès, Morocco · Remote with German teams",
    period: "Apr 2023 — Jul 2026",
    points: [
      "Promoted from a year-long remote internship to a full-time engineering role, delivering projects for the agency's German client base.",
      "Designed and shipped custom Magento 1 and Magento 2 modules to production, extending catalogue, checkout and pricing behaviour without breaking upgrade paths.",
      "Built REST API integrations between Magento, TYPO3 and third-party enterprise systems for product, order and customer data.",
      "Improved page load times on high-traffic storefronts with MySQL query optimisation, index tuning, full-page cache strategy and Elasticsearch configuration.",
      "Built responsive storefronts with Hyvä, Tailwind CSS, AlpineJS and KnockoutJS, replacing heavier legacy front-end layers.",
      "Led code reviews, set team standards for OOP, MVC and design patterns, and turned client requirements into specifications and estimates.",
    ],
    tags: [
      "Magento 2",
      "PHP 8",
      "Hyvä",
      "Tailwind CSS",
      "REST APIs",
      "MySQL",
      "Elasticsearch",
    ],
  },
  {
    role: "Software Engineer Intern — Web Developer",
    company: "Cartware GmbH",
    place: "Germany · Remote",
    period: "Apr 2022 — Mar 2023",
    points: [
      "Developed and customised Magento 1 and Magento 2 solutions for enterprise e-commerce clients, focused on checkout and storefront performance.",
      "Built custom modules and back-end features in PHP, plus responsive front-end components with Hyvä, Tailwind CSS, AlpineJS and jQuery.",
      "Integrated Elasticsearch to improve product search relevance and response times.",
      "Configured Dockerised development and production environments on Linux; managed dependencies with Composer and Git.",
      "Worked in Agile/Scrum with German teams: sprint planning, peer reviews and production bug fixing.",
    ],
    tags: ["Magento", "PHP", "Docker", "Linux", "Composer", "Git", "Scrum"],
  },
];

export interface ClientProject {
  name: string;
  sector: string;
  text: string;
  tags: string[];
}

export const CLIENT_PROJECTS: ClientProject[] = [
  {
    name: "Anita",
    sector: "Lingerie & swimwear · International",
    text: "Storefront development: custom modules, catalogue and checkout features, responsive front-end components.",
    tags: ["Magento 2", "PHP", "Hyvä"],
  },
  {
    name: "Carhartt",
    sector: "Workwear & streetwear · International",
    text: "Feature development and maintenance on a high-traffic platform — front-end and back-end fixes and performance work.",
    tags: ["Magento", "PHP", "Performance"],
  },
  {
    name: "Edwin",
    sector: "Denim & fashion · Europe",
    text: "Platform customisation, product catalogue and storefront improvements.",
    tags: ["Magento", "PHP", "Front-end"],
  },
  {
    name: "Gigaset",
    sector: "Telecommunications · Germany",
    text: "E-commerce development including REST API integration with enterprise systems for product, order and customer data.",
    tags: ["Magento", "REST APIs", "ERP"],
  },
  {
    name: "Komar",
    sector: "Wallpaper & wall decoration · Germany",
    text: "Catalogue features, custom modules and storefront optimisation.",
    tags: ["Magento", "PHP", "Custom modules"],
  },
  {
    name: "Ottzeus",
    sector: "E-commerce platform",
    text: "Back-end module development, bug fixing and platform maintenance.",
    tags: ["Magento", "PHP", "Maintenance"],
  },
  {
    name: "Sportokay",
    sector: "Sporting goods retail · Germany",
    text: "Large-catalogue performance: MySQL tuning, Elasticsearch search relevance and full-page cache strategy.",
    tags: ["MySQL", "Elasticsearch", "Caching"],
  },
];

export interface StudioProject {
  name: string;
  kind: string;
  text: string;
  features: string[];
  stack: string[];
  url: string;
  /** Public, all-rights-reserved repo (view only). */
  repo?: string;
  image: string;
}

export const STUDIO_PROJECTS: StudioProject[] = [
  {
    name: "Aurelle",
    kind: "Luxury skincare e-commerce",
    text: "A sensorial skincare store with a 35-product catalogue, a guided routine finder, smooth scrolling and theme variants.",
    features: ["Product catalogue", "Routine finder", "Theme switcher"],
    stack: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "Lenis"],
    url: "https://aurelle-skincare-craftcode.netlify.app",
    repo: "https://github.com/chama700/aurelle-skincare",
    image: asset("images/projects/aurelle.webp"),
  },
  {
    name: "Maison Valère",
    kind: "Contemporary workwear store",
    text: "An editorial fashion storefront for men's and women's collections, with collection pages, wishlist and cart.",
    features: ["Collections", "Wishlist & cart", "Editorial layout"],
    stack: ["Next.js", "React", "Tailwind CSS", "Lucide"],
    url: "https://maison-valere.netlify.app",
    repo: "https://github.com/chama700/maison-valere",
    image: asset("images/projects/maison-valere.webp"),
  },
  {
    name: "Safar",
    kind: "Premium car rental · Morocco",
    text: "A grand-touring rental site with a fleet showcase, services pages and a pickup/return booking search.",
    features: ["Booking search", "Fleet showcase", "Multi-page routing"],
    stack: ["React", "Vite", "React Router", "Framer Motion", "Lenis"],
    url: "https://safar-car-rental.netlify.app",
    repo: "https://github.com/chama700/safar-car-rental",
    image: asset("images/projects/safar.webp"),
  },
  {
    name: "Maison Oak",
    kind: "Furniture & interiors store",
    text: "A warm, image-led furniture storefront organised by room — living, bedroom, dining — with promotions and brand story.",
    features: ["Room collections", "Promo banner", "Responsive grid"],
    stack: ["React", "Vite", "Tailwind CSS v4", "Lucide"],
    url: "https://maison-oak-craftcode.netlify.app",
    repo: "https://github.com/chama700/maison-oak",
    image: asset("images/projects/maison-oak.webp"),
  },
  {
    name: "Sienne",
    kind: "Leather handbags brand",
    text: "A brand storefront for handcrafted bags, with lookbook sections, collections and scroll-triggered animations.",
    features: ["Lookbook", "Collections", "Scroll animations"],
    stack: ["React", "Vite", "CSS3", "Intersection Observer"],
    url: "https://sienne-handbags-demo.netlify.app",
    image: asset("images/projects/sienne.webp"),
  },
  {
    name: "Rafiq Cosmetics",
    kind: "Parapharmacy · Fès",
    text: "Four complete design proposals for a local parapharmacy. Every product can be ordered on WhatsApp in one click; one version adds a 2-question skin diagnostic.",
    features: [
      "4 design directions",
      "WhatsApp ordering",
      "Interactive diagnostic",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "WhatsApp API"],
    url: "https://rafiq-cosmetics-demo.netlify.app",
    image: asset("images/projects/rafiq.webp"),
  },
];

export interface CodeProject {
  name: string;
  kind: string;
  text: string;
  stack: string[];
  repo?: string;
}

export const CODE_PROJECTS: CodeProject[] = [
  {
    name: "Market Shop",
    kind: "Full stack · MERN",
    text: "Fruit & vegetable e-commerce app with a React storefront and a TypeScript Express API: JWT authentication, sessions, product catalogue and cart.",
    stack: [
      "React",
      "Material UI",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "TypeScript",
      "MongoDB",
      "JWT",
    ],
    repo: "https://github.com/chama700/market_shop",
  },
  {
    name: "Task Manager",
    kind: "Full stack · MERN",
    text: "Task management app with authentication, due dates and a global store — React/Redux front-end backed by a Node.js REST API.",
    stack: [
      "React",
      "Vite",
      "Redux Toolkit",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
    ],
    repo: "https://github.com/chama700/task_management",
  },
  {
    name: "Digital Asset Management Platform",
    kind: "Master's graduation project",
    text: "Full-stack platform for centralised storage, tagging, search and retrieval of enterprise digital assets: upload pipeline, metadata model and access control.",
    stack: ["Full stack", "Search", "Access control"],
  },
  {
    name: "Formation Management",
    kind: "PHP · Custom MVC",
    text: "Training and course management web application with a hand-built MVC architecture, Tailwind UI and a Dockerised LAMP stack.",
    stack: ["PHP", "MVC", "MySQL", "Tailwind CSS", "Docker"],
    repo: "https://github.com/chama700/formation_management",
  },
  {
    name: "Magento 2 Docker",
    kind: "DevOps",
    text: "Reproducible Magento 2 development environment with Docker Compose, Varnish configuration and a Makefile for everyday commands.",
    stack: ["Docker Compose", "Magento 2", "Varnish", "Makefile"],
    repo: "https://github.com/chama700/magento2-docker",
  },
  {
    name: "Product Measurement & Comparison",
    kind: "Magento 2 module",
    text: "Custom module that lets shoppers compare products by physical measurements, built with custom attributes, layout XML, blocks and templates.",
    stack: ["Magento 2", "PHP", "Layout XML"],
  },
  {
    name: "Computer Vision",
    kind: "AI · Master's coursework",
    text: "Transfer-learning image classifier (cats vs dogs) and YOLOv8 real-time object detection.",
    stack: ["Python", "YOLOv8", "Transfer learning", "Jupyter"],
    repo: "https://github.com/chama700/computer-vision",
  },
  {
    name: "Snake Game",
    kind: "Java desktop",
    text: "Classic snake game with a modern look, animations and day/night themes, rendered with custom Swing painting.",
    stack: ["Java 21", "Swing"],
    repo: "https://github.com/chama700/java-snake-game",
  },
];

export const SKILLS = [
  {
    group: "Front-end",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Angular",
      "Redux Toolkit",
      "Tailwind CSS",
      "Framer Motion",
      "Hyvä",
      "AlpineJS",
      "KnockoutJS",
      "HTML5 / CSS3",
    ],
  },
  {
    group: "Back-end",
    items: [
      "Node.js",
      "Express",
      "PHP 8 (OOP)",
      "Laravel",
      "Magento 2 / Adobe Commerce",
      "Magento 1",
      "Java",
      "Python",
    ],
  },
  {
    group: "APIs & data",
    items: [
      "REST API design",
      "JWT auth",
      "TYPO3 integration",
      "ERP integration",
      "MySQL",
      "MongoDB",
      "Elasticsearch",
      "Oracle",
    ],
  },
  {
    group: "DevOps & tools",
    items: [
      "Docker",
      "Docker Compose",
      "Linux",
      "Git / GitHub",
      "Composer",
      "Robo",
      "Vite",
      "Netlify / Vercel",
    ],
  },
  {
    group: "Ways of working",
    items: [
      "Agile / Scrum",
      "Code review",
      "Design patterns",
      "MVC",
      "Remote collaboration",
      "Claude Code / Codex",
    ],
  },
] as const;

export const EDUCATION = [
  {
    title: "Master's Degree (Bac+5) — Software and Application Development",
    school: "ENSA — National School of Applied Sciences, Fès",
    period: "2024 — 2026",
    text: "Software Engineering & Artificial Intelligence: MERN stack, Laravel, Angular, Java, Python, machine learning, Oracle, NoSQL, Scrum, UML, design patterns.",
  },
  {
    title: "DUT — Embedded Systems",
    school: "EST — Higher School of Technology, Fès",
    period: "2020 — 2022",
    text: "Embedded programming with Arduino, STM32, ESP32, Raspberry Pi and FPGA.",
  },
] as const;

export const CERTIFICATIONS = [
  {
    title: "Adobe Commerce Developer Professional (AD0-E724)",
    status: "In preparation · 2026",
  },
] as const;
