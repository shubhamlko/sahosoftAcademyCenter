/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./src/index.css",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#09090b",
        surface: "#111113",
        "surface-hover": "#18181b",
        line: "#27272a",
        fg: "#fafafa",
        muted: "#a1a1aa",
        subtle: "#71717a",
        brand: "#5e6ad2",
        "brand-hover": "#6b77db",
        success: "#22a06b",
        warning: "#b8860b",
        // Legacy aliases (used across JSX) — map to new tokens
        dark: "#09090b",
        card: "#111113",
        "card-hover": "#18181b",
        border: "#27272a",
        primary: "#5e6ad2",
        "primary-hover": "#6b77db",
        secondary: "#a1a1aa",
      },
      fontFamily: {
        sans: ["'Inter'", "system-ui", "-apple-system", "sans-serif"],
        display: ["'Inter'", "system-ui", "-apple-system", "sans-serif"],
        body: ["'Inter'", "system-ui", "-apple-system", "sans-serif"],
      },
      fontSize: {
        "2xs": ["0.6875rem", { lineHeight: "1rem" }],
      },
      boxShadow: {
        sm: "0 1px 2px rgba(0, 0, 0, 0.24)",
        card: "0 1px 3px rgba(0, 0, 0, 0.2), 0 1px 2px rgba(0, 0, 0, 0.12)",
      },
      borderRadius: {
        DEFAULT: "6px",
        md: "8px",
        lg: "10px",
      },
      maxWidth: {
        page: "72rem",
      },
    },
  },
  plugins: [],
};
