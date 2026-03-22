/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./pages/**/*.{js,jsx}','./components/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces','Georgia','serif'],
        body: ['DM Sans','system-ui','sans-serif'],
      },
      colors: {
        brand: { 50:'#E6F1FB', 100:'#B5D4F4', 400:'#378ADD', 600:'#185FA5', 800:'#0C447C', 900:'#042C53' },
        ink: '#111111',
      }
    },
  },
  plugins: [],
}
