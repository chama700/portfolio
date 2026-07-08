import {
  CheckCircle2,
  Briefcase,
  GraduationCap,
  Globe2,
  Code2,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ABOUT, SITE } from "@/data/portfolio";

const quickFacts = [
  { icon: Briefcase, label: "Role", value: "Software Engineer" },
  { icon: Code2, label: "Focus", value: "Enterprise Magento & PHP" },
  { icon: GraduationCap, label: "Studying", value: "SE & AI (Master's)" },
  { icon: Globe2, label: "Location", value: SITE.location },
];

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow="About Me"
        title="Engineering reliable software for international teams"
        description={ABOUT.intro}
      />

      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
        {/* Narrative */}
        <Reveal className="space-y-5">
          {ABOUT.paragraphs.map((p, i) => (
            <p
              key={i}
              className="text-base leading-relaxed text-brand-600/90 sm:text-[1.05rem] dark:text-sky-100/75"
            >
              {p}
            </p>
          ))}

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {ABOUT.highlights.map((h) => (
              <li
                key={h}
                className="flex items-start gap-2.5 text-sm font-medium text-brand-700 dark:text-sky-100/85"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-brand-500 dark:text-sky-300"
                  aria-hidden
                />
                {h}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Quick facts card */}
        <Reveal delay={0.15}>
          <div className="glass-card p-6 sm:p-7">
            <h3 className="font-display text-lg font-semibold text-brand-900 dark:text-white">
              Quick facts
            </h3>
            <dl className="mt-5 space-y-4">
              {quickFacts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sky-100 text-brand-700 dark:bg-white/10 dark:text-sky-200">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-brand-400 dark:text-sky-100/50">
                      {label}
                    </dt>
                    <dd className="text-sm font-semibold text-brand-800 dark:text-white">
                      {value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>

            <div className="mt-6 rounded-xl bg-brand-700 p-5 text-sky-100 dark:bg-white/5">
              <p className="text-sm leading-relaxed">
                <span className="font-semibold text-white">
                  Open to remote roles
                </span>{" "}
                across Europe, Canada and the US. Let's build something great
                together.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
