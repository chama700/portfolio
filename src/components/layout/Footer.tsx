import { Github, Linkedin, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/portfolio";

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-100 bg-sky-50/50 dark:border-white/10 dark:bg-brand-950">
      <div className="container-px py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand + pitch */}
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-700 font-display text-sm font-bold text-sky-200 dark:bg-sky-200 dark:text-brand-900">
                CB
              </span>
              <span className="font-display text-lg font-semibold text-brand-900 dark:text-white">
                {SITE.name}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-brand-600/90 dark:text-sky-100/70">
              {SITE.headline} {SITE.availability}.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={SITE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="grid h-10 w-10 place-items-center rounded-full border border-brand-200 text-brand-700 transition-colors hover:border-brand-400 hover:bg-white dark:border-white/15 dark:text-sky-100 dark:hover:bg-white/5"
              >
                <Github className="h-5 w-5" aria-hidden />
              </a>
              <a
                href={SITE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid h-10 w-10 place-items-center rounded-full border border-brand-200 text-brand-700 transition-colors hover:border-brand-400 hover:bg-white dark:border-white/15 dark:text-sky-100 dark:hover:bg-white/5"
              >
                <Linkedin className="h-5 w-5" aria-hidden />
              </a>
              <a
                href={`mailto:${SITE.email}`}
                aria-label="Email"
                className="grid h-10 w-10 place-items-center rounded-full border border-brand-200 text-brand-700 transition-colors hover:border-brand-400 hover:bg-white dark:border-white/15 dark:text-sky-100 dark:hover:bg-white/5"
              >
                <Mail className="h-5 w-5" aria-hidden />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-800 dark:text-white">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-sm text-brand-600/90 transition-colors hover:text-brand-800 dark:text-sky-100/70 dark:hover:text-white"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-800 dark:text-white">
              Get in touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-brand-600/90 dark:text-sky-100/70">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-brand-800 dark:hover:text-white"
                >
                  <Mail className="h-4 w-4" aria-hidden />
                  {SITE.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4" aria-hidden />
                {SITE.location}
              </li>
              <li>
                <a
                  href={SITE.resume}
                  download
                  className="inline-flex items-center gap-1 font-medium text-brand-700 transition-colors hover:text-brand-900 dark:text-sky-200 dark:hover:text-white"
                >
                  Download Resume
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-brand-100 pt-6 text-sm text-brand-500 sm:flex-row dark:border-white/10 dark:text-sky-100/50">
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>
          <p>Designed &amp; built with React, TypeScript &amp; TailwindCSS.</p>
        </div>
      </div>
    </footer>
  );
}
