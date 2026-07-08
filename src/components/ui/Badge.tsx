import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  className?: string;
  variant?: "solid" | "soft" | "outline";
}

const variants = {
  solid: "bg-brand-700 text-white dark:bg-sky-200 dark:text-brand-900",
  soft: "bg-sky-100 text-brand-700 dark:bg-white/10 dark:text-sky-100",
  outline:
    "border border-brand-200 text-brand-700 dark:border-white/15 dark:text-sky-100",
};

/** Small pill used for tech tags and category labels. */
export function Badge({ children, className, variant = "soft" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
