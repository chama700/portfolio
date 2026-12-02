import { Award, GraduationCap } from "lucide-react";
import { CERTIFICATIONS, EDUCATION } from "@/data/portfolio";
import { Reveal, Section, SectionHeading } from "@/components/ui";

export function Education() {
  return (
    <Section id="education" className="pt-0 sm:pt-0">
      <SectionHeading eyebrow="Education" title="Degrees & certification" />
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {EDUCATION.map((e, i) => (
          <Reveal
            key={e.title}
            delay={0.05 * i}
            className="card flex flex-col p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent">
                <GraduationCap size={20} />
              </span>
              <span className="rounded-full bg-raised px-3 py-1 text-xs font-semibold">
                {e.period}
              </span>
            </div>
            <h3 className="mt-4 font-bold leading-snug">{e.title}</h3>
            <p className="mt-1 text-sm font-medium text-accent">{e.school}</p>
            <p className="mt-3 text-sm text-muted">{e.text}</p>
          </Reveal>
        ))}
        {CERTIFICATIONS.map((c) => (
          <Reveal key={c.title} delay={0.1} className="card flex flex-col p-6">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent">
              <Award size={20} />
            </span>
            <h3 className="mt-4 font-bold leading-snug">{c.title}</h3>
            <p className="mt-1 text-sm font-medium text-accent">Adobe</p>
            <p className="mt-3 text-sm text-muted">{c.status}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
