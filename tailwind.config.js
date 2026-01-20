/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        secondary: {
          DEFAULT: "#FF5722",
          light: "#FF8A50",
          dark: "#E64A19",
        },
      }
    },
  },
  plugins: [],
}

