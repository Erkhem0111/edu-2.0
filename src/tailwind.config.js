/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-cyan': '#00F3FF',
        'neon-magenta': '#FF00E0',
        'neon-lime': '#CF0',
        'cyber-dark': '#0D0D0D',
        'cyber-card': '#1A1B26',
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow-cyan': '0 0 15px rgba(0, 243, 255, 0.5)',
        'glow-magenta': '0 0 20px rgba(255, 0, 224, 0.3)',
      }
    },
  },
  plugins: [],
}