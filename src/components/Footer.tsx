import { SITE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container flex flex-col items-center justify-between gap-3 py-8 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {SITE.name} · {SITE.role}
        </p>
        <p>
          {SITE.location} · {SITE.availability}
        </p>
      </div>
    </footer>
  );
}
