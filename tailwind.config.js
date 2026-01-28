/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
       fontFamily: {
        merriweather: ['"Merriweather Sans"', 'sans-serif'],
        inter:['"Inter Tight"', 'sans-serif']
      },
    },
  },
  plugins: [],
}