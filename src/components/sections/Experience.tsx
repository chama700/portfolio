import { Briefcase, MapPin, CheckCircle2 } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { EXPERIENCE } from "@/data/portfolio";

export function Experience() {
  return (
    <Section id="experience" muted>
      <SectionHeading
        eyebrow="Experience"
        title="A track record in enterprise e-commerce"
        description="Three years building and maintaining Magento platforms for German and international merchants — from remote internship to full-time engineer."
      />

      <div className="relative mx-auto max-w-3xl">
        {/* Vertical line */}
        <div
          className="absolute left-4 top-2 h-full w-px bg-gradient-to-b from-brand-300 via-brand-200 to-transparent sm:left-1/2 dark:from-white/20 dark:via-white/10"
          aria-hidden
        />

        <ol className="space-y-10">
          {EXPERIENCE.map((job, i) => (
            <li key={job.company} className="relative">
              <Reveal delay={i * 0.05}>
                <div className="relative pl-12 sm:pl-0">
                  {/* Node */}
                  <span
                    className="absolute left-4 top-2 z-10 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full border-4 border-white bg-brand-700 text-white shadow-soft sm:left-1/2 dark:border-brand-950 dark:bg-sky-300 dark:text-brand-900"
                    aria-hidden
                  >
                    <Briefcase className="h-3.5 w-3.5" />
                  </span>

                  <div
                    className={
                      "sm:w-[calc(50%-2rem)] " +
                      (i % 2 === 0 ? "sm:ml-auto" : "sm:mr-auto")
                    }
                  >
                    <article className="glass-card p-6">
                      <div className="flex flex-wrap items-center gap-2">
                        {job.current && (
                          <Badge variant="solid" className="gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                            Current
                          </Badge>
                        )}
                        <Badge variant="soft">{job.type}</Badge>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-bold text-brand-900 dark:text-white">
                        {job.role}
                      </h3>
                      <p className="mt-0.5 font-semibold text-brand-700 dark:text-sky-200">
                        {job.company}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-brand-500 dark:text-sky-100/60">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-4 w-4" aria-hidden />
                          {job.location}
                        </span>
                        <span className="font-medium">{job.period}</span>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-brand-600/90 dark:text-sky-100/70">
                        {job.description}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {job.achievements.map((a) => (
                          <li
                            key={a}
                            className="flex items-start gap-2 text-sm text-brand-600/90 dark:text-sky-100/75"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-brand-500 dark:text-sky-300"
                              aria-hidden
                            />
                            {a}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {job.stack.map((tech) => (
                          <Badge key={tech} variant="outline">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </article>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
