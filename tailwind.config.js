/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#F0F7F3',
          100: '#DCEDE5',
          200: '#BADBCB',
          300: '#8FC2AC',
          400: '#5FA187',
          500: '#3D8268',
          600: '#2A6B52',
          700: '#245C46',
          800: '#1D4A39',
          900: '#163C2E',
          950: '#0C261C',
        },
        surface: {
          light: '#F8F9F7',
          dark: '#141916',
        },
        card: {
          light: '#FFFFFF',
          dark: '#1C231F',
        },
        ink: {
          light: '#202622',
          dark: '#E8ECE9',
        },
        muted: {
          light: '#858B87',
          dark: '#9BA39D',
        },
        line: {
          light: '#E8ECE9',
          dark: '#2C352F',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(32, 38, 34, 0.04), 0 4px 16px rgba(32, 38, 34, 0.05)',
        'card-dark': '0 1px 2px rgba(0, 0, 0, 0.3), 0 4px 16px rgba(0, 0, 0, 0.25)',
        lift: '0 2px 4px rgba(32, 38, 34, 0.06), 0 12px 32px rgba(32, 38, 34, 0.10)',
      },
    },
  },
  plugins: [],
};
