import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "./ThemeToggle";

const SECTION_IDS = NAV_LINKS.map((l) => l.id);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNav = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-brand-100/70 bg-white/80 backdrop-blur-lg dark:border-white/10 dark:bg-brand-950/80"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav
        className="container-px flex h-16 items-center justify-between lg:h-20"
        aria-label="Primary"
      >
        {/* Brand */}
        <button
          onClick={() => handleNav("home")}
          className="group flex items-center gap-2.5 rounded-full"
          aria-label="Go to top"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-700 font-display text-sm font-bold text-sky-200 shadow-soft transition-transform group-hover:scale-105 dark:bg-sky-200 dark:text-brand-900">
            CB
          </span>
          <span className="hidden font-display text-base font-semibold text-brand-900 sm:block dark:text-white">
            Chaymae B. Mkadem
          </span>
        </button>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <button
                  onClick={() => handleNav(link.id)}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "text-brand-800 dark:text-white"
                      : "text-brand-600/80 hover:text-brand-800 dark:text-sky-100/70 dark:hover:text-white",
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-sky-100 dark:bg-white/10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button
            as="a"
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNav("contact");
            }}
            size="sm"
            className="hidden sm:inline-flex"
          >
            Hire Me
          </Button>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="grid h-10 w-10 place-items-center rounded-full border border-brand-200/70 text-brand-700 lg:hidden dark:border-white/15 dark:text-sky-100"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden />
            ) : (
              <Menu className="h-5 w-5" aria-hidden />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-brand-100/70 bg-white/95 backdrop-blur-lg lg:hidden dark:border-white/10 dark:bg-brand-950/95"
          >
            <ul className="container-px flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNav(link.id)}
                    className={cn(
                      "w-full rounded-xl px-4 py-3 text-left text-base font-medium transition-colors",
                      activeSection === link.id
                        ? "bg-sky-100 text-brand-800 dark:bg-white/10 dark:text-white"
                        : "text-brand-700 hover:bg-brand-50 dark:text-sky-100/80 dark:hover:bg-white/5",
                    )}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li className="mt-2">
                <Button
                  as="a"
                  href={SITE.resume}
                  download
                  variant="outline"
                  className="w-full"
                >
                  Download Resume
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
