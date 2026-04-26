/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'resq-navy': '#0D1117',
        'resq-red': '#E53E3E',
        'resq-blue': '#3182CE',
        'resq-green': '#38A169',
      },
      fontFamily: {
        heading: ['Rajdhani', 'sans-serif'],
        body: ['Nunito', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
