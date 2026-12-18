/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'], display: ['Fraunces', 'Georgia', 'serif'] },
      colors: { brand: { 50: '#f1f5ff', 100: '#e0e9ff', 500: '#4f6bed', 600: '#3b52d4', 700: '#2f41ab', 900: '#1b2563' } },
    },
  },
  plugins: [],
};
