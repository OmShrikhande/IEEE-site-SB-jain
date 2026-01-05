/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ieee-navy': '#2E2A6E',
        'ieee-green': '#5BA646',
        'ieee-red': '#E30613',
        'ieee-light': '#F5F7FA',
        'ieee-gray': '#4A4A4A',
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'sans-serif'],
        heading: ['Poppins', 'Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
