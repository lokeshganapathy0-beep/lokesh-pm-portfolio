export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'deep-black': '#0a0a0a',
        'burnt-orange': '#cc5500',
        'rust-red': '#8b4513',
        'neon-orange': '#ff6b35',
      },
      fontFamily: {
        'serif': ['Georgia', 'serif'],
        'sans': ['Poppins', 'sans-serif'],
      },
      screens: {
        'desktop': '1366px',
      },
    },
  },
  plugins: [],
}
