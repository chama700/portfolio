import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  /** Adds a subtle tinted background to alternate sections. */
  muted?: boolean;
}

/** Consistent vertical rhythm and container width for every page section. */
export function Section({ id, children, className, muted }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-20 py-20 sm:py-24 lg:py-28",
        muted && "bg-sky-50/60 dark:bg-brand-900/30",
        className,
      )}
    >
      <div className="container-px">{children}</div>
    </section>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

/** Standardized section header: eyebrow label, title and optional description. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "mb-12 flex flex-col gap-4 sm:mb-16",
        align === "center" ? "items-center text-center" : "items-start",
        className,
      )}
    >
      <span className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-700 dark:bg-white/10 dark:text-sky-200">
        <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden />
        {eyebrow}
      </span>
      <h2 className="max-w-2xl font-display text-3xl font-bold leading-tight text-brand-900 sm:text-4xl lg:text-[2.75rem] dark:text-white">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "max-w-2xl text-base leading-relaxed text-brand-600/90 sm:text-lg dark:text-sky-100/70",
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
