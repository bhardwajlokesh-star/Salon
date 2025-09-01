/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'serif'], // Elegant serif for headlines
        sans: ['Inter', 'sans-serif'],        // Clean sans-serif for body
      },
      colors: {
        'gold-accent': '#C5A059', // Muted gold accent
        'dark-neutral': '#333333', // Deep neutral for text/elements
        'light-neutral': '#F5F5DC', // Creamy beige for backgrounds
        'deep-rose': '#884A5B', // A deep rose, as an alternative or additional accent
      },
    },
  },
  plugins: [],
}