import { GraduationCap, Calendar } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { EDUCATION } from "@/data/portfolio";

export function Education() {
  return (
    <Section id="education">
      <SectionHeading
        eyebrow="Education"
        title="Academic foundation"
        description="A path from applied sciences into embedded systems and, now, advanced software engineering and artificial intelligence."
      />

      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-3">
        {EDUCATION.map((edu, i) => (
          <Reveal key={edu.degree} delay={i * 0.08}>
            <article className="glass-card group flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-sky-100 text-brand-700 transition-colors group-hover:bg-brand-700 group-hover:text-white dark:bg-white/10 dark:text-sky-200">
                <GraduationCap className="h-6 w-6" aria-hidden />
              </span>
              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-brand-400 dark:text-sky-100/50">
                <Calendar className="h-3.5 w-3.5" aria-hidden />
                {edu.period}
              </div>
              <h3 className="mt-2 font-display text-base font-bold leading-snug text-brand-900 dark:text-white">
                {edu.field}
              </h3>
              <p className="mt-1 text-sm font-medium text-brand-700 dark:text-sky-200">
                {edu.degree}
              </p>
              <p className="mt-1 text-sm text-brand-500 dark:text-sky-100/60">
                {edu.school}
              </p>
              {edu.description && (
                <p className="mt-3 border-t border-brand-100 pt-3 text-sm leading-relaxed text-brand-600/90 dark:border-white/10 dark:text-sky-100/70">
                  {edu.description}
                </p>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
