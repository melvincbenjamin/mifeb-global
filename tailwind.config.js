
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#101E3B",
          dark: "#0A1428",
          light: "#1B3157",
        },

        gold: {
          DEFAULT: "#D5AD55",
          light: "#E8C979",
          dark: "#B58B35",
        },

        // Keep existing class names working
        forest: "#101E3B",
        forest2: "#1B3157",
        lime: "#D5AD55",

        cream: "#F7F6F2",
        ink: "#101E3B",
        muted: "#667085",
      },

      fontFamily: {
        display: ["Manrope", "sans-serif"],
        sans: ["DM Sans", "sans-serif"],
      },

      boxShadow: {
        soft: "0 15px 45px rgba(16, 30, 59, 0.10)",
      },
    },
  },
  plugins: [],
};
