import {
  ShoppingCart,
  Server,
  Layout,
  Store,
  ShieldCheck,
  Gauge,
  type LucideIcon,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { StaggerGroup, Reveal } from "@/components/ui/Reveal";
import { SERVICES } from "@/data/portfolio";

const ICONS: Record<string, LucideIcon> = {
  ShoppingCart,
  Server,
  Layout,
  Store,
  ShieldCheck,
  Gauge,
};

export function Services() {
  return (
    <Section id="services">
      <SectionHeading
        eyebrow="Services"
        title="How I can help your team"
        description="From a single Magento feature to a full e-commerce build, I deliver reliable, well-tested software and clear communication."
      />

      <StaggerGroup
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        stagger={0.07}
      >
        {SERVICES.map((service) => {
          const Icon = ICONS[service.icon] ?? Server;
          return (
            <Reveal key={service.title}>
              <article className="glass-card group relative h-full overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg">
                {/* Accent hover glow */}
                <div
                  className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-sky-200/50 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100 dark:bg-brand-600/40"
                  aria-hidden
                />
                <span className="relative grid h-12 w-12 place-items-center rounded-xl bg-brand-700 text-sky-100 shadow-soft transition-transform duration-300 group-hover:scale-110 dark:bg-white/10 dark:text-sky-200">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="relative mt-4 font-display text-lg font-semibold text-brand-900 dark:text-white">
                  {service.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-brand-600/90 dark:text-sky-100/70">
                  {service.description}
                </p>
              </article>
            </Reveal>
          );
        })}
      </StaggerGroup>
    </Section>
  );
}
