/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eef2f7',
          100: '#d7e0ed',
          200: '#b3c4dc',
          300: '#849ec2',
          400: '#5877a3',
          500: '#395784',
          600: '#294168',
          700: '#1f3252',
          800: '#16243d',
          900: '#0f1c2e',
          950: '#09111d',
        },
        gold: {
          50: '#fbf6ea',
          100: '#f5e8ca',
          200: '#ebcf90',
          300: '#e0bc6a',
          400: '#d4ab4e',
          500: '#c8a04b',
          600: '#aa7e34',
          700: '#875f28',
          800: '#6c4b23',
          900: '#593e20',
        },
        cream: {
          50: '#fdfbf7',
          100: '#f8f3e8',
          200: '#efe6d4',
          300: '#e3d4b8',
          400: '#d3be97',
          500: '#bfa272',
        },
        sepia: {
          50: '#f8f3ee',
          100: '#ede2d5',
          200: '#d9c2aa',
          300: '#c19f7c',
          400: '#a67b54',
          500: '#8a5f3b',
          600: '#6f4a2e',
          700: '#5b402a',
          800: '#493322',
          900: '#3e2b1d',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Lora"', 'Georgia', 'serif'],
        manuscript: ['"Cinzel"', '"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        atlas: '0 10px 30px -10px rgba(15, 28, 46, 0.25)',
        'atlas-gold': '0 12px 32px -12px rgba(200, 160, 75, 0.35)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.45s ease-out both',
        shimmer: 'shimmer 1.8s linear infinite',
      },
    },
  },
  plugins: [],
};
