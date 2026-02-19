/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#047857",
        secondary: "#064E3B",
      },
    },
  },
  plugins: [],
};
