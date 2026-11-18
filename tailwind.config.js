/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: "#f6f1e7",
        section: "#efe7d6",
        ink: "#1b1915",
        accent: "#a63d21",
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        sans: ["Karla", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}
