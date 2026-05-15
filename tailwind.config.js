/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx,js,jsx}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        line: '#E6E8EF',
        canvas: '#F4F5F9',
        success: '#0FAF6C',
        danger: '#FF3B30',
      },
      fontFamily: {
        sans: [
          '"Noto Sans Georgian"',
          '"Helvetica Neue"',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
      },
      borderRadius: {
        card: '12px',
        chip: '8px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(20, 24, 40, 0.04), 0 1px 3px rgba(20, 24, 40, 0.06)',
        pop: '0 8px 24px rgba(20, 24, 40, 0.08)',
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          lg: '1.5rem',
          xl: '2rem',
        },
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1200px',
          '2xl': '1280px',
        },
      },
    },
  },
  plugins: [],
};
