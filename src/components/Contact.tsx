import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { SITE } from "@/data/portfolio";
import { Em, GithubIcon, LinkedinIcon, Reveal } from "@/components/ui";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  };

  const channels = [
    {
      icon: <Mail size={18} />,
      label: "Email",
      value: SITE.email,
      href: `mailto:${SITE.email}`,
    },
    {
      icon: <MessageCircle size={18} />,
      label: "WhatsApp",
      value: SITE.phone,
      href: SITE.whatsapp,
    },
    {
      icon: <Phone size={18} />,
      label: "Phone",
      value: SITE.phone,
      href: `tel:${SITE.phone.replace(/\s/g, "")}`,
    },
    {
      icon: <LinkedinIcon className="h-[18px] w-[18px]" />,
      label: "LinkedIn",
      value: "in/chaymaebelamkadem",
      href: SITE.socials.linkedin,
    },
    {
      icon: <GithubIcon className="h-[18px] w-[18px]" />,
      label: "GitHub",
      value: "github.com/chama700",
      href: SITE.socials.github,
    },
  ];

  return (
    <section id="contact" className="pb-20 sm:pb-28">
      <div className="container">
        <Reveal className="overflow-hidden rounded-[2rem] bg-ink text-bg">
          <div className="grid gap-12 p-8 sm:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:p-16">
            <div>
              <p className="inline-flex items-center gap-2.5 rounded-full border border-bg/20 px-3.5 py-1.5 text-sm font-medium">
                <span className="h-2 w-2 animate-pulse-dot rounded-full bg-good" />
                Available now · Freelance · 100% remote
              </p>
              <h2 className="mt-6 text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
                Have a mission or a project? <Em>Let's talk.</Em>
              </h2>
              <p className="mt-5 max-w-lg text-lg opacity-75">
                Long-term freelance missions, fixed-scope builds or extra hands
                for your agency — send me a few lines about the project and I'll
                reply within 24 hours.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${SITE.email}?subject=${encodeURIComponent("Freelance mission")}`}
                  className="btn bg-accent px-6 py-3 text-accent-ink hover:-translate-y-0.5"
                >
                  <Mail size={16} /> Email me
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="btn border border-bg/25 px-6 py-3 hover:-translate-y-0.5 hover:border-bg/60"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}{" "}
                  {copied ? "Copied!" : "Copy email"}
                </button>
                <a
                  href={SITE.cv}
                  download
                  className="btn border border-bg/25 px-6 py-3 hover:-translate-y-0.5 hover:border-bg/60"
                >
                  <Download size={16} /> CV (PDF)
                </a>
              </div>
            </div>

            <ul className="divide-y divide-bg/15 self-center rounded-2xl border border-bg/15">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="group flex items-center gap-4 px-5 py-4 transition hover:bg-bg/5"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-bg/10">
                      {c.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs uppercase tracking-[0.14em] opacity-60">
                        {c.label}
                      </span>
                      <span className="block truncate font-semibold">
                        {c.value}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="opacity-40 transition group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
