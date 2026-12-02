import { ArrowUpRight, Building2, Code2, Palette } from "lucide-react";
import {
  CLIENT_PROJECTS,
  CODE_PROJECTS,
  STUDIO_PROJECTS,
} from "@/data/portfolio";
import {
  Em,
  GithubIcon,
  Reveal,
  Section,
  SectionHeading,
  Tags,
} from "@/components/ui";
import type { ReactNode } from "react";

function SubHeading({
  icon,
  title,
  text,
  count,
}: {
  icon: ReactNode;
  title: string;
  text: string;
  count: number;
}) {
  return (
    <Reveal className="flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex items-start gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
          {icon}
        </span>
        <div>
          <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
          <p className="mt-1 max-w-xl text-muted">{text}</p>
        </div>
      </div>
      <span className="font-serif text-5xl italic leading-none text-accent/80">
        {String(count).padStart(2, "0")}
      </span>
    </Reveal>
  );
}

export function Work() {
  return (
    <Section id="work" className="border-y border-line bg-surface">
      <SectionHeading
        eyebrow="Selected work"
        title={
          <>
            Brands, studio builds &amp; <Em>open-source</Em> code
          </>
        }
        intro="Client platforms I delivered in agency teams, websites I designed and built end to end, and full stack projects you can read on GitHub."
      />

      {/* 1 — Client brands */}
      <div className="mt-16">
        <SubHeading
          icon={<Building2 size={22} />}
          title="International client projects"
          text="E-commerce platforms delivered with Cartware GmbH / Morocommerce for brands across Europe (2022 – 2026)."
          count={CLIENT_PROJECTS.length}
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CLIENT_PROJECTS.map((p, i) => (
            <Reveal
              key={p.name}
              delay={0.04 * (i % 3)}
              className="flex flex-col rounded-2xl border border-line bg-bg p-6"
            >
              <div className="flex h-full flex-col">
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="text-xl font-extrabold tracking-tight">
                    {p.name}
                  </h4>
                  <span className="text-xs font-semibold text-muted">
                    0{i + 1}
                  </span>
                </div>
                <p className="mt-0.5 text-sm font-medium text-accent">
                  {p.sector}
                </p>
                <p className="mt-3 flex-1 text-sm text-muted">{p.text}</p>
                <Tags items={p.tags} className="mt-4" />
              </div>
            </Reveal>
          ))}
          <Reveal
            delay={0.08}
            className="flex flex-col justify-center rounded-2xl bg-ink p-6 text-bg lg:col-span-2 lg:p-8"
          >
            <div>
              <p className="font-serif text-3xl italic leading-tight">
                Your brand next?
              </p>
              <p className="mt-2 text-sm opacity-75">
                I join agency and in-house teams as a remote freelance
                developer.
              </p>
              <a
                href="#contact"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold underline-offset-4 hover:underline"
              >
                Start a conversation <ArrowUpRight size={15} />
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {/* 2 — CraftCode studio */}
      <div className="mt-24">
        <SubHeading
          icon={<Palette size={22} />}
          title="CraftCode studio — live websites"
          text="Brand sites and storefronts I designed and built myself, published under my studio name CraftCode. Open them live, or read the code on GitHub (view only, all rights reserved)."
          count={STUDIO_PROJECTS.length}
        />
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {STUDIO_PROJECTS.map((p, i) => (
            <Reveal key={p.name} delay={0.05 * (i % 2)}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-bg transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="relative block overflow-hidden border-b border-line bg-raised"
                  aria-label={`Open ${p.name} live`}
                >
                  <img
                    src={p.image}
                    alt={`${p.name} homepage screenshot`}
                    width={1120}
                    height={700}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-neutral-900 opacity-0 shadow transition group-hover:opacity-100">
                    Live site <ArrowUpRight size={13} />
                  </span>
                </a>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                    {p.kind}
                  </p>
                  <h4 className="mt-1.5 text-xl font-bold">
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-accent"
                    >
                      {p.name}
                    </a>
                  </h4>
                  <p className="mt-2 text-sm text-muted">{p.text}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-1.5">
                        <span className="h-1 w-1 rounded-full bg-accent" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="min-h-5 flex-1" aria-hidden="true" />
                  <div className="border-t border-line pt-4">
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                      Built with
                    </p>
                    <Tags items={p.stack} />
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary px-4 py-2"
                      >
                        Live site <ArrowUpRight size={15} />
                      </a>
                      {p.repo && (
                        <a
                          href={p.repo}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-ghost px-4 py-2"
                          title="Source code — view only, all rights reserved"
                        >
                          <GithubIcon className="h-4 w-4" /> View code
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* 3 — Code projects */}
      <div className="mt-24">
        <SubHeading
          icon={<Code2 size={22} />}
          title="Full stack & personal projects"
          text="MERN applications, PHP, Magento, DevOps and AI work — most of it open on GitHub."
          count={CODE_PROJECTS.length}
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CODE_PROJECTS.map((p, i) => (
            <Reveal
              key={p.name}
              delay={0.04 * (i % 4)}
              className="flex flex-col rounded-2xl border border-line bg-bg p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                {p.kind}
              </p>
              <h4 className="mt-1.5 font-bold leading-snug">{p.name}</h4>
              <p className="mt-2 flex-1 text-sm text-muted">{p.text}</p>
              <Tags items={p.stack} className="mt-4" />
              {p.repo && (
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold hover:text-accent"
                >
                  <GithubIcon className="h-4 w-4" /> View code{" "}
                  <ArrowUpRight size={14} />
                </a>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
