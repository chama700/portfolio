/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1180px" },
    },
    extend: {
      colors: {
        bg: token("bg"),
        surface: token("surface"),
        raised: token("raised"),
        ink: token("ink"),
        muted: token("muted"),
        line: token("line"),
        accent: token("accent"),
        "accent-ink": token("accent-ink"),
        "accent-soft": token("accent-soft"),
        good: token("good"),
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        serif: ["'Instrument Serif'", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 1px 0 rgb(var(--line) / 1), 0 18px 40px -28px rgb(var(--shadow) / 0.45)",
        lift: "0 1px 0 rgb(var(--line) / 1), 0 30px 60px -30px rgb(var(--shadow) / 0.6)",
      },
      keyframes: {
        marquee: { to: { transform: "translateX(-50%)" } },
        pulseDot: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgb(var(--good) / 0.55)" },
          "50%": { boxShadow: "0 0 0 6px rgb(var(--good) / 0)" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "pulse-dot": "pulseDot 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
