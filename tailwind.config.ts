import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palette Navy/Gold institutionnelle - MEF Proposition 3
        primary: {
          DEFAULT: "#1e3a5f",    // deep navy blue
          50: "#f0f5fa",
          100: "#dae5f2",
          200: "#b8cce6",
          300: "#8badd4",
          400: "#5a89be",
          500: "#3a6a9f",
          600: "#2e5584",
          700: "#264668",
          800: "#1e3a5f",
          900: "#192f4d",
          950: "#0f1e33",
        },
        secondary: {
          DEFAULT: "#d4af37",    // gold/amber
          50: "#fdfaf1",
          100: "#faf2d9",
          200: "#f5e3b0",
          300: "#efd07e",
          400: "#e8bd4d",
          500: "#d4af37",
          600: "#b8932a",
          700: "#977524",
          800: "#7b5f22",
          900: "#664d20",
        },
        accent: {
          DEFAULT: "#d97706",    // amber-600
          50: "#FFF7ED",
          100: "#FFEDD5",
          200: "#FED7AA",
          300: "#FDBA74",
          400: "#FB923C",
          500: "#F97316",
          600: "#d97706",
          700: "#C2410C",
          800: "#9A3412",
          900: "#7C2D12",
        },
        slate: {
          25: "#FCFCFD",
          50: "#F8FAFC",
          100: "#F1F5F9",
          150: "#EAEFF5",
          200: "#E2E8F0",
          300: "#CBD5E1",
          400: "#94A3B8",
          500: "#64748B",
          600: "#475569",
          700: "#334155",
          800: "#1E293B",
          900: "#0F172A",
          950: "#020617",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "0.875rem" }],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
      },
      boxShadow: {
        "subtle": "0 1px 2px 0 rgb(0 0 0 / 0.03)",
        "card": "0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.03)",
        "card-hover": "0 10px 15px -3px rgb(0 0 0 / 0.08), 0 4px 6px -4px rgb(0 0 0 / 0.04)",
        "elevated": "0 20px 25px -5px rgb(0 0 0 / 0.08), 0 8px 10px -6px rgb(0 0 0 / 0.04)",
        "glow-navy": "0 0 40px -10px rgba(30, 58, 95, 0.4)",
        "glow-gold": "0 0 40px -10px rgba(212, 175, 55, 0.4)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      gridTemplateColumns: {
        "16": "repeat(16, minmax(0, 1fr))",
        "sidebar": "280px 1fr",
        "sidebar-sm": "240px 1fr",
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-out",
        "slide-down": "slideDown 0.3s ease-out",
        "slide-up": "slideUp 0.3s ease-out",
        "float": "float 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-5px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
