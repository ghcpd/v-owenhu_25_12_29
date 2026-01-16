/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['\"Poppins\"', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        primary: {
          50: '#e6f6f3',
          100: '#c2e7de',
          200: '#9cd7c7',
          300: '#6fc4ac',
          400: '#43b394',
          500: '#1f9c7b',
          600: '#0f7a60',
          700: '#0a5e4a',
          800: '#084c3c',
          900: '#063b2f',
        },
        accent: '#f59e0b',
        surface: '#0b1f1a',
      },
      boxShadow: {
        card: '0 12px 40px rgba(0,0,0,0.12)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.4s ease-out both',
      },
    },
  },
  plugins: [],
};
