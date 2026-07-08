import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Download,
  Sparkles,
  Github,
  Linkedin,
  MapPin,
} from "lucide-react";
import { SITE, STATS, TECH_MARQUEE, type Stat } from "@/data/portfolio";
import { Button } from "@/components/ui/Button";
import { useCountUp } from "@/hooks/useCountUp";

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

/** Rotating job-title line under the name. */
function RotatingRoles() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(
      () => setIndex((i) => (i + 1) % SITE.roles.length),
      2400,
    );
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-block h-[1.4em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block text-gradient"
        >
          {SITE.roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function StatCounter({ stat }: { stat: Stat }) {
  const { ref, value } = useCountUp(stat.value);
  return (
    <div className="text-center sm:text-left">
      <div className="font-display text-2xl font-bold text-brand-900 sm:text-3xl dark:text-white">
        <span ref={ref}>
          {stat.prefix}
          {value}
          {stat.suffix}
        </span>
      </div>
      <div className="mt-1 text-xs font-medium text-brand-500 sm:text-sm dark:text-sky-100/60">
        {stat.label}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36"
    >
      {/* Decorative background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid-light bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_60%,transparent_100%)] dark:opacity-[0.15]" />
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-sky-200/40 blur-3xl dark:bg-brand-700/30" />
        <div className="absolute -right-24 top-40 h-96 w-96 rounded-full bg-brand-200/30 blur-3xl dark:bg-brand-600/20" />
      </div>

      <div className="container-px pb-16 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
          {/* Left: copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-brand-200/70 bg-white/70 px-4 py-1.5 text-sm font-medium text-brand-700 shadow-soft backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-sky-100"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {SITE.availability}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-brand-900 sm:text-5xl lg:text-6xl dark:text-white"
            >
              {SITE.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-3 font-display text-2xl font-bold sm:text-3xl lg:text-4xl"
            >
              <RotatingRoles />
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-brand-600/90 sm:text-lg dark:text-sky-100/70"
            >
              {SITE.headline} Specialized in enterprise Magento, PHP and
              full-stack engineering — with an eye for performance, clean
              architecture and delightful user experience.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button as="a" href={SITE.resume} download size="lg">
                <Download className="h-5 w-5" aria-hidden />
                Download Resume
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollTo("projects")}
              >
                View Projects
                <ArrowRight className="h-5 w-5" aria-hidden />
              </Button>
              <Button
                variant="ghost"
                size="lg"
                onClick={() => scrollTo("contact")}
              >
                <Sparkles className="h-5 w-5" aria-hidden />
                Hire Me
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-8 flex items-center gap-5 text-sm text-brand-500 dark:text-sky-100/60"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" aria-hidden />
                {SITE.location}
              </span>
              <span className="h-4 w-px bg-brand-200 dark:bg-white/15" />
              <a
                href={SITE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="transition-colors hover:text-brand-800 dark:hover:text-white"
              >
                <Github className="h-5 w-5" aria-hidden />
              </a>
              <a
                href={SITE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="transition-colors hover:text-brand-800 dark:hover:text-white"
              >
                <Linkedin className="h-5 w-5" aria-hidden />
              </a>
            </motion.div>
          </div>

          {/* Right: portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative mx-auto w-full max-w-sm lg:max-w-md"
          >
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-brand-600/20 via-sky-300/30 to-brand-400/20 blur-2xl" />
              {/* Photo placeholder */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/60 bg-gradient-to-br from-sky-100 to-brand-100 shadow-soft-lg dark:border-white/10 dark:from-brand-800 dark:to-brand-900">
                <div className="absolute inset-0 grid place-items-center">
                  <div className="flex flex-col items-center gap-3 text-brand-500/70 dark:text-sky-100/40">
                    <span className="grid h-24 w-24 place-items-center rounded-full bg-white/70 font-display text-3xl font-bold text-brand-700 shadow-soft dark:bg-white/10 dark:text-sky-200">
                      CB
                    </span>
                    <span className="text-xs font-medium uppercase tracking-widest">
                      Your photo here
                    </span>
                  </div>
                </div>
                {/* Subtle shine */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-900/10 to-transparent" />
              </div>

              {/* Floating cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                className="absolute -left-6 top-10 rounded-2xl border border-brand-100 bg-white/90 px-4 py-3 shadow-soft-lg backdrop-blur dark:border-white/10 dark:bg-brand-900/90"
              >
                <div className="text-xs font-medium text-brand-500 dark:text-sky-100/60">
                  Currently at
                </div>
                <div className="text-sm font-bold text-brand-800 dark:text-white">
                  Morocommerce
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 5,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute -right-4 bottom-12 rounded-2xl border border-brand-100 bg-white/90 px-4 py-3 shadow-soft-lg backdrop-blur dark:border-white/10 dark:bg-brand-900/90"
              >
                <div className="text-xs font-medium text-brand-500 dark:text-sky-100/60">
                  Focus
                </div>
                <div className="text-sm font-bold text-brand-800 dark:text-white">
                  Enterprise Magento
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-14 grid grid-cols-2 gap-6 rounded-2xl border border-brand-100 bg-white/70 p-6 shadow-soft backdrop-blur sm:grid-cols-4 sm:gap-4 dark:border-white/10 dark:bg-white/5"
        >
          {STATS.map((stat) => (
            <StatCounter key={stat.label} stat={stat} />
          ))}
        </motion.div>
      </div>

      {/* Tech marquee */}
      <div className="relative border-y border-brand-100 bg-sky-50/60 py-5 dark:border-white/10 dark:bg-brand-900/30">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent dark:from-brand-950" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent dark:from-brand-950" />
        <div className="flex overflow-hidden">
          <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10">
            {[...TECH_MARQUEE, ...TECH_MARQUEE].map((tech, i) => (
              <span
                key={i}
                className="whitespace-nowrap font-display text-lg font-semibold text-brand-400 dark:text-sky-100/40"
              >
                {tech}
              </span>
            ))}
          </div>
          <div
            className="flex shrink-0 animate-marquee items-center gap-10 pr-10"
            aria-hidden
          >
            {[...TECH_MARQUEE, ...TECH_MARQUEE].map((tech, i) => (
              <span
                key={i}
                className="whitespace-nowrap font-display text-lg font-semibold text-brand-400 dark:text-sky-100/40"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
