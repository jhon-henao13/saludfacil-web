/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', "system-ui", "sans-serif"],
        display: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          white: "#FFFFFE",
          blue: "#0393D3",
          sky: "#7FC8E9",
          orange: "#EA5728",
          dark: "#050E1D",
        },
      },
      boxShadow: {
        "glow-blue": "0 0 35px -5px rgba(3, 147, 211, 0.45)",
        "glow-orange": "0 0 30px -5px rgba(234, 87, 40, 0.45)",
      },
    },
  },
  plugins: [],
};