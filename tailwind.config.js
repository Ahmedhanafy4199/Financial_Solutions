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
          dark: '#081c33',
          navy: '#0b2b52',
          primary: '#0e4980',
          blue: '#196db3',
          light: '#2a88d8',
          sky: '#ebf4fc',
          ice: '#f3f8fd',
        },
        accent: {
          red: '#e52e2d',
          darkRed: '#c11b1a',
          hover: '#cf2221',
          light: '#fee2e2',
        }
      },
      fontFamily: {
        cairo: ['Cairo', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(14, 73, 128, 0.08)',
        'card': '0 10px 30px -4px rgba(11, 43, 82, 0.08)',
        'elevated': '0 20px 40px -6px rgba(11, 43, 82, 0.12)',
      }
    },
  },
  plugins: [],
}
