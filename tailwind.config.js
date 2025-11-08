/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{html,js,css}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FACC15",
        secondary: "#1E3A8A",
        'travel-blue': '#F0F7FF',
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        cursive: ["Playfair Display", "serif"],
      },
    },
  },
  plugins: [],
}

