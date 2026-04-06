import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        border: "#1f2937",
        panel: "#0f172a",
        panel2: "#111827",
        muted: "#94a3b8",
        brand: "#7c3aed",
        brand2: "#22c55e"
      },
      boxShadow: {
        soft: "0 12px 40px rgba(2,6,23,.25)"
      }
    },
  },
  plugins: [],
} satisfies Config;
