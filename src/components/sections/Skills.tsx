import { motion } from "framer-motion";
import {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SKILL_GROUPS, LANGUAGES } from "@/data/portfolio";

// Map data-layer icon names to concrete components (keeps data serializable).
const ICONS: Record<string, LucideIcon> = {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
};

function SkillBar({ name, level }: { name: string; level: number }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-sm font-medium text-brand-700 dark:text-sky-100/85">
          {name}
        </span>
        <span className="text-xs font-semibold text-brand-400 dark:text-sky-100/50">
          {level}%
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-brand-100 dark:bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-brand-600 to-brand-400 dark:from-sky-300 dark:to-sky-200"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <Section id="skills" muted>
      <SectionHeading
        eyebrow="Skills"
        title="A pragmatic, full-stack toolbox"
        description="Deep in the backend, comfortable across the frontend — the tools I use to ship enterprise-grade software."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {SKILL_GROUPS.map((group, i) => {
          const Icon = ICONS[group.icon] ?? Code2;
          return (
            <Reveal
              key={group.category}
              delay={i * 0.05}
              className={i === 0 ? "lg:row-span-2" : ""}
            >
              <div className="glass-card h-full p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-700 text-sky-100 dark:bg-white/10 dark:text-sky-200">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-brand-900 dark:text-white">
                    {group.category}
                  </h3>
                </div>
                <div className="mt-5 space-y-4">
                  {group.skills.map((s) => (
                    <SkillBar key={s.name} name={s.name} level={s.level} />
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}

        {/* Languages */}
        <Reveal delay={0.1}>
          <div className="glass-card h-full p-6">
            <h3 className="font-display text-lg font-semibold text-brand-900 dark:text-white">
              Languages
            </h3>
            <div className="mt-5 space-y-4">
              {LANGUAGES.map((lang) => (
                <div key={lang.name}>
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-sm font-medium text-brand-700 dark:text-sky-100/85">
                      {lang.name}
                    </span>
                    <span className="text-xs font-semibold text-brand-400 dark:text-sky-100/50">
                      {lang.level}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-brand-100 dark:bg-white/10">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-sky-400 to-brand-500 dark:from-sky-200 dark:to-sky-400"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.proficiency}%` }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
