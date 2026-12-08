/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: '#0A192F',
        'navy-light': '#112240',
        slate: '#8892B0',
        'slate-light': '#A8B2D1',
      },
    },
  },
  plugins: [],
};
