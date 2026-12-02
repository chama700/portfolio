import { Briefcase } from "lucide-react";
import { EXPERIENCE } from "@/data/portfolio";
import { Em, Reveal, Section, SectionHeading, Tags } from "@/components/ui";

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Experience"
        title={
          <>
            Four years shipping <Em>production</Em> e-commerce
          </>
        }
        intro="Remote engineering for a German e-commerce agency, from internship to full-time engineer."
      />
      <ol className="relative mt-12 space-y-8 border-l border-line pl-8 sm:pl-10">
        {EXPERIENCE.map((job, i) => (
          <li key={job.role} className="relative">
            <span className="absolute -left-[3.05rem] top-1 grid h-9 w-9 place-items-center rounded-full border border-line bg-surface text-accent sm:-left-[3.55rem]">
              <Briefcase size={16} />
            </span>
            <Reveal delay={0.05 * i} className="card p-6 sm:p-8">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <div>
                  <h3 className="text-lg font-bold sm:text-xl">{job.role}</h3>
                  <p className="mt-0.5 font-medium text-accent">
                    {job.company}
                  </p>
                  <p className="text-sm text-muted">{job.place}</p>
                </div>
                <p className="shrink-0 rounded-full bg-raised px-3 py-1 text-sm font-semibold sm:mt-1">
                  {job.period}
                </p>
              </div>
              <ul className="mt-5 space-y-2.5">
                {job.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[0.95rem] text-muted">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <Tags items={job.tags} className="mt-6" />
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
