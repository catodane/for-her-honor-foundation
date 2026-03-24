/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          brand: {
            ivory: "#F9F7F2",
            forest: "#2D4F36",
            gold: "#C5A059",
          }
        },
      },
    },
    plugins: [],
  }