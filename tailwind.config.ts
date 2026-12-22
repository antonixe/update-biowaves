import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      // Values live in app/globals.css.
      colors: {
        field: "var(--field)",
        paper: "var(--paper)",
        route: "var(--route)",
        ink: { DEFAULT: "var(--ink)", soft: "var(--ink-soft)" },
        line: "var(--line)",
        signal: "var(--signal)",
        service: { DEFAULT: "var(--service)", soft: "var(--service-soft)", ink: "var(--service-ink)" },
      },
    },
  },
  plugins: [],
}

export default config
