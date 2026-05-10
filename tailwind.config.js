/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{html,js}"
  ],
  theme: {
    extend: {
      fontFamily: {
        vazir: ["Vazir", "sans-serif"]
      },
        colors: {

        primary: "var(--color-primary)",
        primaryLight: "var(--color-primary-light)",
        primaryDark: "var(--color-primary-dark)",

        secondary: "var(--color-secondary)",

        bg: "var(--color-bg)",
        surface: "var(--color-surface)",

        text: "var(--color-text)",
        textMuted: "var(--color-text-muted)",

        border: "var(--color-border)"

      }
    },
  },
  plugins: [],
}
