/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        "2xl": "1200px",
      },
    },
    extend: {
      colors: {
        // Deep corporate navy — the brand primary (#1f2c67) expanded into a full scale.
        brand: {
          50: "#eef1f8",
          100: "#d9e0f0",
          200: "#b3c1e1",
          300: "#8199c9",
          400: "#4f6bab",
          500: "#324a86",
          600: "#26386a",
          700: "#1f2c67",
          800: "#1a244f",
          900: "#151c3d",
          950: "#0d1226",
        },
        // Soft sky secondary (#d6e8f2).
        sky: {
          50: "#f2f8fc",
          100: "#e4f0f8",
          200: "#d6e8f2",
          300: "#b3d4e8",
          400: "#84b8d8",
          500: "#5b99c4",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        display: ["Sora", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 8px -2px rgb(31 44 103 / 0.08), 0 8px 24px -8px rgb(31 44 103 / 0.10)",
        "soft-lg":
          "0 4px 16px -4px rgb(31 44 103 / 0.10), 0 16px 48px -12px rgb(31 44 103 / 0.16)",
        glow: "0 0 0 1px rgb(31 44 103 / 0.06), 0 12px 40px -12px rgb(31 44 103 / 0.28)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin-slow 24s linear infinite",
        marquee: "marquee 30s linear infinite",
      },
      backgroundImage: {
        "grid-light":
          "linear-gradient(to right, rgb(31 44 103 / 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgb(31 44 103 / 0.04) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
