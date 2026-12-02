import { SKILLS } from "@/data/portfolio";
import { Em, Reveal, Section, SectionHeading } from "@/components/ui";

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Skills"
        title={
          <>
            The toolbox, <Em>front to back</Em>
          </>
        }
      />
      <div className="mt-12 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
        {SKILLS.map((g, i) => (
          <Reveal
            key={g.group}
            delay={0.04 * i}
            className="grid gap-4 p-6 sm:grid-cols-[200px_1fr] sm:p-8"
          >
            <h3 className="font-bold">{g.group}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li
                  key={s}
                  className="rounded-lg border border-line bg-bg px-3 py-1.5 text-sm font-medium transition hover:border-accent hover:text-accent"
                >
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
