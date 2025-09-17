/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        acuminPro: ['"acumin-pro"', 'sans-serif'],
        acuminProCondensed: ['"acumin-pro-condensed"', 'sans-serif'],
        acuminProExtraCondensed: ['"acumin-pro-extra-condensed"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
