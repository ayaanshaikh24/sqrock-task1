/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: '#000000',
        surfaceCard: '#1a1a1a',
        surfaceElevated: '#262626',
        surfaceSoft: '#0d0d0d',
        carbonGray: '#2b2b2b',
        hairline: '#3c3c3c',
        hairlineStrong: '#262626',
        mBlueLight: '#0066b1',
        mBlueDark: '#1c69d4',
        mRed: '#e22718',
        bodyText: '#bbbbbb',
        bodyStrong: '#e6e6e6',
        mutedText: '#7e7e7e',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['Saira Condensed', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '0px',
        none: '0px',
        xs: '2px',
        sm: '4px',
        md: '6px',
        full: '9999px',
      },
      letterSpacing: {
        button: '1.5px',
        uppercase: '1.5px',
      },
      boxShadow: {
        'bmw-glow': '0 0 30px -5px rgba(28, 105, 212, 0.3)',
      }
    },
  },
  plugins: [],
}
