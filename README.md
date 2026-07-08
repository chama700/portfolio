# Chaymae Bella Mkadem — Portfolio

A premium, production-ready personal portfolio for a Software Engineer &
Magento Developer. Built for performance, accessibility and SEO, with an
elegant corporate-navy aesthetic and smooth, tasteful motion.

![Tech](https://img.shields.io/badge/React-18-1f2c67) ![Tech](https://img.shields.io/badge/TypeScript-5-1f2c67) ![Tech](https://img.shields.io/badge/Vite-5-1f2c67) ![Tech](https://img.shields.io/badge/TailwindCSS-3-1f2c67)

---

## ✨ Features

- **Modern stack** — React 18 + Vite + TypeScript, TailwindCSS, Framer Motion, Lucide icons.
- **Dark / Light mode** — system-aware, persisted to `localStorage`.
- **Fully responsive** — mobile-first, refined at every breakpoint.
- **Performance** — route/section code-splitting, lazy loading, manual vendor chunks, custom fonts with `display=swap`.
- **SEO** — dynamic meta via `react-helmet-async`, Open Graph & Twitter cards, JSON-LD `Person` structured data, `robots.txt`, `sitemap.xml`.
- **Accessibility** — semantic HTML, ARIA labels, keyboard-friendly focus rings, `prefers-reduced-motion` support, WCAG-minded contrast.
- **Micro-interactions** — scroll progress bar, back-to-top, animated counters, animated skill bars, timeline reveals, rotating role headline, tech marquee.
- **Polished details** — branded loader, custom 404 page, sticky glass navbar with active-section highlighting, working contact form with validation.

## 🗂️ Project structure

```
portfolio/
├─ public/                 # Static assets served as-is
│  ├─ favicon.svg
│  ├─ robots.txt
│  ├─ sitemap.xml
│  ├─ _redirects           # Netlify SPA fallback
│  ├─ 404.html             # Static-host SPA fallback
│  └─ resume.pdf           # ← replace with your real résumé
├─ src/
│  ├─ components/
│  │  ├─ layout/           # Navbar, Footer, ThemeToggle, ScrollProgress, BackToTop, Loader
│  │  ├─ sections/         # Hero, About, Experience, Projects, Skills, Education, Services, Testimonials, Contact
│  │  ├─ ui/               # Button, Badge, Section, Reveal (reusable primitives)
│  │  └─ SEO.tsx           # Head + structured data
│  ├─ data/portfolio.ts    # ← single source of truth for ALL content
│  ├─ hooks/               # useTheme, useScrollProgress, useActiveSection, useCountUp
│  ├─ lib/utils.ts         # cn() class helper
│  ├─ pages/               # Home, NotFound
│  ├─ App.tsx              # Routing + layout
│  ├─ main.tsx             # Entry (providers)
│  └─ index.css            # Tailwind layers + base styles
├─ index.html
├─ tailwind.config.js      # Brand color scale, fonts, shadows, animations
├─ vite.config.ts
└─ package.json
```

## 🚀 Getting started

**Requirements:** Node.js 18+ and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:5173)
npm run dev

# 3. Type-check + production build
npm run build

# 4. Preview the production build locally
npm run preview
```

Other scripts:

```bash
npm run lint      # ESLint
npm run format    # Prettier
```

## ✏️ Customizing content

Almost everything you'll want to change lives in **`src/data/portfolio.ts`** —
name, roles, headline, contact info, social links, experience, projects,
skills, education, services, languages and testimonials. Components read from
this file, so you rarely need to touch JSX.

A few extra touches:

- **Photo** — replace the placeholder in `src/components/sections/Hero.tsx` with an `<img>` (drop the image in `src/assets/` and import it).
- **Résumé** — put your PDF at `public/resume.pdf` (the buttons link to `/resume.pdf`).
- **Social links** — update `SITE.socials` in `src/data/portfolio.ts`.
- **Brand color** — the palette derives from `#1f2c67`; adjust the `brand` / `sky` scales in `tailwind.config.js`.
- **OG image** — add `public/og-image.png` (1200×630) for rich link previews.
- **Domain** — update `SITE.url` in the data file and the URLs in `robots.txt` / `sitemap.xml`.

## 🌍 Deployment

The app is a static SPA — deploy the `dist/` folder anywhere.

### Vercel (recommended)

1. Push the repo to GitHub and **Import Project** at [vercel.com/new](https://vercel.com/new).
2. Framework preset: **Vite**. Build command `npm run build`, output `dist`.
3. Deploy. `vercel.json` already handles SPA rewrites and long-lived asset caching.

### Netlify

1. **Add new site → Import an existing project.**
2. Build command `npm run build`, publish directory `dist`.
3. Deploy. `public/_redirects` handles SPA fallback automatically.

Or via CLI:

```bash
npm run build
npx netlify deploy --prod --dir=dist
```

### GitHub Pages

A workflow is included at `.github/workflows/deploy.yml`.

1. Push to `main`.
2. In your repo: **Settings → Pages → Build and deployment → Source: GitHub Actions.**
3. If your site is served from a **subpath** (`https://<user>.github.io/<repo>/`),
   add a repository **variable** `BASE_PATH` = `/<repo>/`
   (**Settings → Secrets and variables → Actions → Variables**).
   For a custom domain or `<user>.github.io`, leave it unset.

The build reads `BASE_PATH` in `vite.config.ts` to set the correct asset base.

## 🧰 Tech stack

| Area       | Choice                                    |
| ---------- | ----------------------------------------- |
| Framework  | React 18 + Vite + TypeScript              |
| Styling    | TailwindCSS 3 (class-based dark mode)     |
| Animation  | Framer Motion                             |
| Icons      | lucide-react                              |
| Routing    | react-router-dom                          |
| SEO / Head | react-helmet-async + JSON-LD              |

## 📄 License

MIT — free to use and adapt. A credit link is appreciated but not required.
