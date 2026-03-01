/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F9F5EF',
        'cream-dark': '#F0E8DA',
        gold: '#B8966A',
        'gold-light': '#D4B483',
        'gold-dark': '#8A6B44',
        charcoal: '#2C2C2C',
        mist: '#E8E0D5',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"EB Garamond"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}


