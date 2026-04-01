/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1.4' }],
        sm: ['0.875rem', { lineHeight: '1.5' }],
        base: ['0.9375rem', { lineHeight: '1.6' }],
        lg: ['1rem', { lineHeight: '1.6' }],
        xl: ['1.125rem', { lineHeight: '1.5' }],
        '2xl': ['1.25rem', { lineHeight: '1.4' }],
        '3xl': ['clamp(1.5rem, 1.35rem + 0.7vw, 2rem)', { lineHeight: '1.25' }],
        '4xl': ['clamp(1.875rem, 1.65rem + 1vw, 2.5rem)', { lineHeight: '1.15' }],
        '5xl': ['clamp(2.25rem, 2rem + 1.2vw, 3rem)', { lineHeight: '1.1' }],
        '6xl': ['clamp(2.75rem, 2.45rem + 1.5vw, 3.5rem)', { lineHeight: '1.05' }],
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          blue: '#0A66C2',
          dark: '#004182',
          bg: '#F3F2EF',
          border: '#E4E2DF'
        }
      }
    },
  },
  plugins: [],
}
