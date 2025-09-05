/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'neutral-950': '#0a0a0a',
        'blue-950': '#172554',
        coral: {
          400: '#ff7f6b',
          500: '#ff6b47',
          600: '#ff5722',
          700: '#e64a19',
          800: '#d84315',
        },
      },
    },
  },
  plugins: [],
};
