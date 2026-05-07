/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      colors: {
        estate: {
          navy:       "#1a2e44",
          "navy-dark":"#0f1e2e",
          gold:       "#b8860b",
          "gold-light":"#d4a843",
          bg:         "#f5f2ed",
          surface:    "#ffffff",
          text:       "#1c1917",
          muted:      "#78716c",
          border:     "#e7e0d5",
          "border-dark":"#c8bfb2",
        },
      },
      keyframes: {
        "fade-up": {
          "0%":   { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up":   "fade-up 0.6s ease both",
        "fade-up-2": "fade-up 0.6s 0.15s ease both",
        "fade-up-3": "fade-up 0.6s 0.3s ease both",
        "fade-in":   "fade-in 0.4s ease both",
      },
    },
  },
  darkMode: "class",
  plugins: [],
};
