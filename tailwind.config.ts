import type { Config } from "tailwindcss";

const config: Config = {
  // hover: styles only apply on devices that can really hover (no sticky hover on touch)
  future: { hoverOnlyWhenSupported: true },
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
      keyframes: {
        float: { "0%,100%": { transform: "translate3d(0,0,0)" }, "50%": { transform: "translate3d(0,-10px,0)" } },
        drift: { "0%,100%": { transform: "translate3d(0,0,0) scale(1)" }, "50%": { transform: "translate3d(3%,4%,0) scale(1.08)" } },
        "blob-a": {
          "0%,100%": { transform: "translate3d(0,0,0) scale(1) rotate(0deg)" },
          "33%": { transform: "translate3d(-18%,14%,0) scale(1.15) rotate(40deg)" },
          "66%": { transform: "translate3d(10%,24%,0) scale(0.9) rotate(-20deg)" },
        },
        "blob-b": {
          "0%,100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(35%,-12%,0) scale(1.2)" },
        },
        "blob-c": {
          "0%,100%": { transform: "translate3d(0,0,0) scale(1)" },
          "40%": { transform: "translate3d(-30%,-18%,0) scale(1.25)" },
          "75%": { transform: "translate3d(-8%,20%,0) scale(0.85)" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        drift: "drift 22s ease-in-out infinite",
        "blob-a": "blob-a 18s ease-in-out infinite",
        "blob-b": "blob-b 14s ease-in-out infinite",
        "blob-c": "blob-c 16s ease-in-out infinite",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15,23,42,.04), 0 8px 24px -8px rgba(15,23,42,.08)",
        glass: "inset 0 1px 0 0 rgba(255,255,255,.75), 0 1px 2px rgba(15,23,42,.04), 0 10px 30px -12px rgba(15,23,42,.12)",
        "glass-lg": "inset 0 1px 0 0 rgba(255,255,255,.9), inset 0 0 0 1px rgba(255,255,255,.35), 0 2px 4px rgba(15,23,42,.04), 0 24px 48px -16px rgba(4,120,96,.22)",
      },
    },
  },
  plugins: [],
};

export default config;
