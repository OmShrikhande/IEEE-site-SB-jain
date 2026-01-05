/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ieee: {
          navy: '#2E2A6E',
          green: '#5BA646',
          red: '#E30613',
          light: '#F5F7FA',
          gray: '#4A4A4A'
        }
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'sans-serif'],
        heading: ['Poppins', 'Montserrat', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
