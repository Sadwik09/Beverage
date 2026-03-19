/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', 'cursive'],
        body: ['"DM Sans"', 'sans-serif'],
        accent: ['"Playfair Display"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        juice: '#FF9500',
        soda: '#00CFFF',
        coffee: '#C8854A',
        energy: '#39FF14',
        traditional: '#E8C99E',
        cocktail: '#FF2D78',
        smoothie: '#A855F7',
        water: '#60C8FF',
      },
    },
  },
  plugins: [],
}
