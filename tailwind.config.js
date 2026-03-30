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
            forestLight: "#3a6347",
            gold: "#C5A059",
            goldPale: "rgba(197,160,89,0.15)",
            goldBorder: "rgba(197,160,89,0.3)",
            text: "#1a2e1f",
            textMuted: "#5a7260",
          }
        },
      },
    },
    plugins: [],
  }