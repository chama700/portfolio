import { useState, type FormEvent } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Send,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/data/portfolio";

const contactChannels = [
  {
    icon: Mail,
    label: "Email",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: SITE.phone,
    href: `tel:${SITE.phoneHref}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: SITE.location,
    href: undefined,
  },
];

type Status = "idle" | "submitting" | "success";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Please enter a valid email.";
    if (form.message.trim().length < 10)
      next.message = "Message should be at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");

    // No backend: compose an email with the message and show success.
    // Swap this block for a real API/Formspree call when available.
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`,
    );
    setTimeout(() => {
      window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
      setStatus("success");
    }, 700);
  };

  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something together"
        description="Have a role, a project or a question? I'm open to remote international opportunities and always happy to talk."
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
        {/* Left: details */}
        <Reveal className="space-y-6">
          <div className="space-y-4">
            {contactChannels.map(({ icon: Icon, label, value, href }) => {
              const inner = (
                <>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-sky-100 text-brand-700 dark:bg-white/10 dark:text-sky-200">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wide text-brand-400 dark:text-sky-100/50">
                      {label}
                    </div>
                    <div className="text-sm font-semibold text-brand-800 dark:text-white">
                      {value}
                    </div>
                  </div>
                </>
              );
              return href ? (
                <a
                  key={label}
                  href={href}
                  className="flex items-center gap-4 rounded-2xl border border-brand-100 bg-white p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-soft-lg dark:border-white/10 dark:bg-brand-900/50"
                >
                  {inner}
                </a>
              ) : (
                <div
                  key={label}
                  className="flex items-center gap-4 rounded-2xl border border-brand-100 bg-white p-4 shadow-soft dark:border-white/10 dark:bg-brand-900/50"
                >
                  {inner}
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={SITE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="grid h-12 w-12 place-items-center rounded-xl border border-brand-200 text-brand-700 transition-colors hover:border-brand-400 hover:bg-brand-50 dark:border-white/15 dark:text-sky-100 dark:hover:bg-white/5"
            >
              <Github className="h-5 w-5" aria-hidden />
            </a>
            <a
              href={SITE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="grid h-12 w-12 place-items-center rounded-xl border border-brand-200 text-brand-700 transition-colors hover:border-brand-400 hover:bg-brand-50 dark:border-white/15 dark:text-sky-100 dark:hover:bg-white/5"
            >
              <Linkedin className="h-5 w-5" aria-hidden />
            </a>
          </div>
        </Reveal>

        {/* Right: form */}
        <Reveal delay={0.1}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="glass-card space-y-5 p-6 sm:p-8"
          >
            {status === "success" ? (
              <div className="flex flex-col items-center gap-4 py-10 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300">
                  <CheckCircle2 className="h-8 w-8" aria-hidden />
                </span>
                <h3 className="font-display text-xl font-bold text-brand-900 dark:text-white">
                  Thank you!
                </h3>
                <p className="max-w-sm text-sm text-brand-600/90 dark:text-sky-100/70">
                  Your email client should have opened with your message. If
                  not, reach me directly at{" "}
                  <a
                    href={`mailto:${SITE.email}`}
                    className="font-medium text-brand-700 underline dark:text-sky-200"
                  >
                    {SITE.email}
                  </a>
                  .
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setStatus("idle");
                    setForm({ name: "", email: "", message: "" });
                  }}
                >
                  Send another message
                </Button>
              </div>
            ) : (
              <>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    id="name"
                    label="Name"
                    value={form.name}
                    error={errors.name}
                    onChange={(v) => setForm((f) => ({ ...f, name: v }))}
                    placeholder="Jane Doe"
                  />
                  <Field
                    id="email"
                    label="Email"
                    type="email"
                    value={form.email}
                    error={errors.email}
                    onChange={(v) => setForm((f) => ({ ...f, email: v }))}
                    placeholder="jane@company.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-medium text-brand-700 dark:text-sky-100/85"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                    placeholder="Tell me about the role or project…"
                    aria-invalid={!!errors.message}
                    className="w-full resize-none rounded-xl border border-brand-200 bg-white px-4 py-3 text-sm text-brand-900 outline-none transition-colors placeholder:text-brand-300 focus:border-brand-500 dark:border-white/15 dark:bg-brand-950/40 dark:text-white dark:placeholder:text-sky-100/30"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-rose-500">
                      {errors.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={status === "submitting"}
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5" aria-hidden />
                      Send Message
                    </>
                  )}
                </Button>
              </>
            )}
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

interface FieldProps {
  id: string;
  label: string;
  value: string;
  error?: string;
  type?: string;
  placeholder?: string;
  onChange: (value: string) => void;
}

function Field({
  id,
  label,
  value,
  error,
  type = "text",
  placeholder,
  onChange,
}: FieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-brand-700 dark:text-sky-100/85"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={!!error}
        className="w-full rounded-xl border border-brand-200 bg-white px-4 py-3 text-sm text-brand-900 outline-none transition-colors placeholder:text-brand-300 focus:border-brand-500 dark:border-white/15 dark:bg-brand-950/40 dark:text-white dark:placeholder:text-sky-100/30"
      />
      {error && (
        <p className="mt-1.5 text-xs font-medium text-rose-500">{error}</p>
      )}
    </div>
  );
}
