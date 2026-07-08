import { useEffect, useState } from "react";

/**
 * Tracks which section is currently in view using IntersectionObserver,
 * so the navbar can highlight the active link.
 */
export function useActiveSection(sectionIds: string[]) {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      {
        // Trigger when a section crosses the upper third of the viewport.
        rootMargin: "-40% 0px -55% 0px",
        threshold: [0, 0.25, 0.5, 1],
      },
    );

    const nodes = sectionIds
      .map((id) => document.getElementById(id))
      .filter((n): n is HTMLElement => n !== null);
    nodes.forEach((n) => observer.observe(n));

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}
