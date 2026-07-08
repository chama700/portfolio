import { Quote } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { StaggerGroup, Reveal } from "@/components/ui/Reveal";
import { TESTIMONIALS } from "@/data/portfolio";

export function Testimonials() {
  return (
    <Section id="testimonials" muted>
      <SectionHeading
        eyebrow="Testimonials"
        title="What colleagues say"
        description="Placeholder testimonials — real quotes from managers and clients will be added here."
      />

      <StaggerGroup
        className="grid gap-6 md:grid-cols-3"
        stagger={0.08}
      >
        {TESTIMONIALS.map((t) => (
          <Reveal key={t.name + t.title}>
            <figure className="glass-card flex h-full flex-col p-6">
              <Quote
                className="h-8 w-8 text-brand-300 dark:text-sky-300/50"
                aria-hidden
              />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-brand-700 dark:text-sky-100/80">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-brand-100 pt-4 dark:border-white/10">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-700 font-display text-sm font-bold text-sky-100 dark:bg-white/10 dark:text-sky-200">
                  {t.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")
                    .slice(0, 2)}
                </span>
                <div>
                  <div className="text-sm font-semibold text-brand-900 dark:text-white">
                    {t.name}
                  </div>
                  <div className="text-xs text-brand-500 dark:text-sky-100/60">
                    {t.title}
                  </div>
                </div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </StaggerGroup>
    </Section>
  );
}
