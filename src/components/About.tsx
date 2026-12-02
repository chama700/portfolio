import { Clock3, GitPullRequest, Wifi, Handshake } from "lucide-react";
import { ABOUT } from "@/data/portfolio";
import { Em, Reveal, Section, SectionHeading } from "@/components/ui";

const ICONS = [Wifi, GitPullRequest, Clock3, Handshake];

export function About() {
  return (
    <Section id="about">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="About me"
            title={
              <>
                Engineer by training, <Em>craftswoman</Em> by habit.
              </>
            }
          />
          <Reveal
            delay={0.1}
            className="mt-6 space-y-4 text-pretty text-lg text-muted"
          >
            {ABOUT.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={0.15} className="mt-8">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">
              Languages
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {ABOUT.languages.map((l) => (
                <li
                  key={l.name}
                  className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm"
                >
                  <span className="font-semibold">{l.name}</span>
                  <span className="text-muted"> · {l.level}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div>
          <Reveal>
            <p className="eyebrow">Freelance &amp; remote</p>
            <h3 className="mt-3 text-2xl font-bold tracking-tight">
              How I work with clients
            </h3>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {ABOUT.remote.map((r, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <Reveal key={r.title} delay={0.05 * i} className="card p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent">
                    <Icon size={20} />
                  </span>
                  <h4 className="mt-4 font-bold">{r.title}</h4>
                  <p className="mt-1.5 text-sm text-muted">{r.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
