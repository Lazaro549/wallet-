/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#22c55e',
          dark: '#16a34a',
          light: '#4ade80',
        },
        surface: {
          DEFAULT: '#0f1a12',
          card: '#162019',
          input: '#1a2e1e',
        },
      },
    },
  },
  plugins: [],
}
