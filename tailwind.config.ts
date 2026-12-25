import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-vazirmatn)", "Tahoma", "Segoe UI", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#ecfdf8",
          100: "#d1faec",
          200: "#a7f3da",
          300: "#6ee7c2",
          400: "#34d3a6",
          500: "#10b98c",
          600: "#059673",
          700: "#047860",
          800: "#065f4d",
          900: "#064e41",
          950: "#022c25",
        },
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15,23,42,.04), 0 8px 24px -8px rgba(15,23,42,.08)",
      },
    },
  },
  plugins: [],
};

export default config;
