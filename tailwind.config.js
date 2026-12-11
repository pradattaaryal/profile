/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./.jsrepo/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "var(--bg)",
        ink: "var(--fg)",
        muted: "var(--muted)",
        subtle: "var(--subtle)",
        line: "var(--border)",
        "line-soft": "var(--border-soft)",
        surface: "var(--surface)",
        chip: "var(--chip-bg)",
        "chip-ink": "var(--chip-fg)",
        "chip-line": "var(--chip-border)",
        inverse: "var(--inverse-bg)",
        "inverse-ink": "var(--inverse-fg)",
        "inverse-muted": "var(--inverse-muted)",
        "inverse-chip": "var(--inverse-chip-bg)",
        "inverse-chip-ink": "var(--inverse-chip-fg)",
        "inverse-chip-line": "var(--inverse-chip-border)",
        "accent-ink": "var(--accent-ink)",
        "accent-muted": "var(--accent-muted)",
      },
      maxWidth: {
        page: "72rem",
      },
      fontFamily: {
        sans: ['"Source Sans 3"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
