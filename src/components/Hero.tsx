import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, MapPin, Globe2 } from "lucide-react";
import { SITE, STATS } from "@/data/portfolio";
import { Em, GithubIcon, LinkedinIcon } from "@/components/ui";

const MARQUEE = [
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "TypeScript",
  "PHP 8",
  "Magento 2",
  "Adobe Commerce",
  "Hyvä",
  "Laravel",
  "Tailwind CSS",
  "Framer Motion",
  "MongoDB",
  "MySQL",
  "Elasticsearch",
  "REST APIs",
  "Docker",
  "Linux",
  "Git",
  "Composer",
  "Robo",
];

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.6,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-36">
      {/* soft background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-accent/15 blur-3xl"
      />
      <div className="container relative grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        <div>
          <motion.p
            {...fade(0)}
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-medium"
          >
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-good" />
            {SITE.availability}
          </motion.p>

          <motion.h1
            {...fade(0.08)}
            className="mt-6 text-balance text-[2.6rem] font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-[4.4rem]"
          >
            Hi, I'm {SITE.firstName}.
            <br />
            <span className="text-muted">Full Stack</span> <Em>Developer</Em>
          </motion.h1>

          <motion.p
            {...fade(0.16)}
            className="mt-6 max-w-xl text-pretty text-lg text-muted"
          >
            {SITE.tagline} 4+ years with international brands, working{" "}
            <strong className="font-semibold text-ink">100% remote</strong>{" "}
            since 2022.
          </motion.p>

          <motion.ul {...fade(0.22)} className="mt-6 flex flex-wrap gap-2">
            {SITE.stack.map((s) => (
              <li
                key={s}
                className="rounded-full bg-ink/[0.06] px-3 py-1 text-sm font-semibold text-ink dark:bg-ink/10"
              >
                {s}
              </li>
            ))}
          </motion.ul>

          <motion.div
            {...fade(0.28)}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a href="#contact" className="btn-primary px-6 py-3">
              Hire me for a mission <ArrowRight size={16} />
            </a>
            <a href={SITE.cv} download className="btn-ghost px-6 py-3">
              <Download size={16} /> Download CV
            </a>
            <div className="ml-1 flex items-center gap-1">
              <a
                href={SITE.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="grid h-11 w-11 place-items-center rounded-full text-muted transition hover:bg-raised hover:text-ink"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={SITE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="grid h-11 w-11 place-items-center rounded-full text-muted transition hover:bg-raised hover:text-ink"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[360px] lg:max-w-none"
        >
          <div
            className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[2rem] sm:translate-x-4 sm:translate-y-4 border-2 border-accent/50"
            aria-hidden="true"
          />
          <div className="relative overflow-hidden rounded-[2rem] bg-raised shadow-lift">
            <img
              src={SITE.photo}
              alt="Portrait of Chaymae Belamkadem"
              width={460}
              height={460}
              className="aspect-[4/5] w-full object-cover object-top"
              fetchPriority="high"
            />
          </div>
          <div className="card absolute -bottom-5 -left-4 flex items-center gap-3 px-4 py-3 sm:-left-8">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-accent-soft text-accent">
              <Globe2 size={19} />
            </span>
            <div className="text-sm leading-tight">
              <p className="font-semibold">Remote · Freelance</p>
              <p className="flex items-center gap-1 text-muted">
                <MapPin size={12} /> {SITE.location} · GMT+1
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* stats */}
      <div className="container relative mt-20">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="flex flex-col-reverse justify-end gap-1 bg-surface px-5 py-6 sm:px-7"
            >
              <dt className="text-sm leading-snug text-muted">{s.label}</dt>
              <dd className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* tech marquee */}
      <div
        className="relative mt-14 border-y border-line bg-surface py-4"
        aria-label="Technologies"
      >
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap text-sm font-semibold text-muted [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          {[...MARQUEE, ...MARQUEE].map((t, i) => (
            <span
              key={i}
              className="flex items-center gap-10"
              aria-hidden={i >= MARQUEE.length}
            >
              {t}
              <span className="h-1.5 w-1.5 rounded-full bg-accent/60" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
