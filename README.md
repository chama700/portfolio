# Chaymae Belamkadem — Portfolio

Personal portfolio of **Chaymae Belamkadem**, Full Stack Developer (React · Node.js · Next.js · PHP · Magento 2).
Available for freelance missions, 100% remote.

Live: https://chaymae-bela-portfolio.netlify.app

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion · Lucide icons

Light / dark theme, responsive down to 320px, reduced-motion support, SEO meta + JSON-LD.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build
npm run lint
```

## Editing content

All text, links and projects live in **`src/data/portfolio.ts`** — edit that file only.

| What                      | Where                                          |
| ------------------------- | ---------------------------------------------- |
| Photo                     | `public/images/chaymae.webp`                   |
| CV (download button)      | `public/Chaymae_Belamkadem_CV_2026.pdf`        |
| Project screenshots       | `public/images/projects/*.webp` (1120×700)     |
| Colours / fonts           | `src/index.css` (CSS variables), `tailwind.config.js` |

To add a CraftCode project: drop a 1120×700 `.webp` screenshot in `public/images/projects/`
and add an entry to `STUDIO_PROJECTS` in `src/data/portfolio.ts`.

## Deploy

- **Netlify** — build command `npm run build`, publish directory `dist` (`public/_redirects` is included).
- **GitHub Pages** — `.github/workflows/deploy.yml` builds and deploys on every push to `main`.
