/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#10251f",
        forest2: "#17382e",
        lime: "#c7e46b",
        cream: "#f7f7f2",
        ink: "#18231f",
        muted: "#6b7771"
      },
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        display: ["Manrope", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 55px rgba(16,37,31,.09)"
      }
    }
  },
  plugins: []
};
