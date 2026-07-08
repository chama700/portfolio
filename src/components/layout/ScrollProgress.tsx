import { useScrollProgress } from "@/hooks/useScrollProgress";

/** Thin gradient bar at the very top that fills as the page is scrolled. */
export function ScrollProgress() {
  const progress = useScrollProgress();
  return (
    <div
      className="fixed inset-x-0 top-0 z-[60] h-1 bg-transparent"
      aria-hidden
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-brand-600 via-brand-400 to-sky-400 transition-transform duration-150 ease-out"
        style={{ transform: `scaleX(${progress})`, width: "100%" }}
      />
    </div>
  );
}
