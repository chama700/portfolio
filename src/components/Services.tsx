import {
  Gauge,
  Layers,
  Plug,
  Server,
  ShoppingCart,
  Sparkles,
} from "lucide-react";
import { SERVICES, type Service } from "@/data/portfolio";
import { Em, Reveal, Section, SectionHeading, Tags } from "@/components/ui";

const ICONS: Record<Service["icon"], typeof Layers> = {
  layers: Layers,
  cart: ShoppingCart,
  sparkles: Sparkles,
  plug: Plug,
  gauge: Gauge,
  server: Server,
};

export function Services() {
  return (
    <Section id="services" className="border-y border-line bg-surface">
      <SectionHeading
        eyebrow="Services"
        title={
          <>
            What I can build <Em>for you</Em>
          </>
        }
        intro="Hire me for a long-term mission, a fixed-scope project or as extra hands for your agency. Same quality bar either way."
      />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => {
          const Icon = ICONS[s.icon];
          return (
            <Reveal
              key={s.title}
              delay={0.05 * (i % 3)}
              className="group flex flex-col rounded-2xl border border-line bg-bg p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-bg transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-ink">
                <Icon size={22} />
              </span>
              <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 flex-1 text-sm text-muted">{s.text}</p>
              <Tags items={s.tags} className="mt-5" />
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
