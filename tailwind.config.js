/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#e8e6df',
        sage: {
          DEFAULT: '#b4b89a',
          light: '#c5c9ad',
          dark: '#6b7059',
        },
        olive: '#4a4f3e',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 7.5px rgba(0,0,0,0.1), 0 4px 3px rgba(0,0,0,0.1)',
      },
    },
  },
  plugins: [],
}
