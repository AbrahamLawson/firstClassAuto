/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6feff',
          100: '#ccfdff',
          200: '#99fbff',
          300: '#66f5f9',
          400: '#5DE0E6',
          500: '#5DE0E6',
          600: '#4bc4c9',
          700: '#3aa8ad',
          800: '#298c90',
          900: '#187074',
        },
        dark: {
          800: '#111111',
          900: '#000000',
        }
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
