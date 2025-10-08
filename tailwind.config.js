/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts,scss}",
  ],
  theme: {
    extend: {
      colors: {
        'pure-black': '#000000',
        'charcoal': '#333333',
        'light-gray': '#f5f5f5',
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'spotlight': 'spotlight 8s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(245, 245, 245, 0.5), 0 0 10px rgba(245, 245, 245, 0.3)' },
          '100%': { boxShadow: '0 0 20px rgba(245, 245, 245, 0.8), 0 0 30px rgba(245, 245, 245, 0.5)' },
        },
        spotlight: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '0.6' },
        },
      },
    },
  },
  plugins: [],
}