/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      spacing: {
        '64': '16rem', // Ensure w-64 is 256px
      }
    },
  },
  plugins: [],
}