/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "quita-beige": "#F5F5DC",
        "quita-ochre": "#C68953",
        "quita-brown": "#5E4839",
        "quita-sand": "#F3E5D8",
      },
      fontFamily: {
        serif: ["Merriweather", "serif"],
        sans: ["Lato", "sans-serif"],
      },
      boxShadow: {
        "tour-card": "0 4px 24px 0 rgba(198,137,83,0.12)",
        "tour-strong": "0 8px 32px 0 rgba(94,72,57,0.18)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        "slide-up": {
          "0%": { transform: "translateY(40px)", opacity: 0 },
          "100%": { transform: "translateY(0)", opacity: 1 },
        },
      },
      animation: {
        "fade-in": "fade-in 1s ease-out",
        "slide-up": "slide-up 0.8s cubic-bezier(0.4,0,0.2,1)",
      },
      screens: {
        xs: "400px",
        "3xl": "1800px",
      },
      typography: {
        DEFAULT: {
          css: {
            color: "#5E4839",
            a: { color: "#C68953", "&:hover": { color: "#5E4839" } },
            h1: { color: "#5E4839" },
            h2: { color: "#C68953" },
            strong: { color: "#C68953" },
          },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

console.log("✅ Chargement de la config Tailwind v4");
