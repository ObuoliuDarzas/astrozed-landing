/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#9A5CFF',
          deep: '#6f3bcb',
        },
        ink: '#1F1F1F',
        mist: '#F5F2FF',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        philosopher: ['"Philosopher"', 'sans-serif'],
      },
      boxShadow: {
        badge: '0 8px 24px rgba(154, 92, 255, 0.12)',
        cta: '0 18px 42px rgba(154, 92, 255, 0.35)',
      },
    },
  },
  plugins: [],
}
