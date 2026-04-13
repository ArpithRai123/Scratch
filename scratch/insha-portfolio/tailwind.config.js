/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        inshaDark: '#111111',
        inshaLight: '#fbfbfb',
        inshaRust: '#c05a3b',
        inshaPlum: '#4b2a3a',
        inshaMatcha: '#d6dacc',
        inshaGrey: '#e5e5e5'
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'Helvetica', 'sans-serif'],
      },
      animation: {
        'kenburns': 'kenburns 20s ease-out infinite alternate',
        'fade-in-up': 'fade-in-up 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slow-pan': 'slow-pan 30s linear infinite',
      },
      keyframes: {
        'kenburns': {
          '0%': { transform: 'scale(1) translate(0, 0)' },
          '100%': { transform: 'scale(1.1) translate(-2%, -1%)' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slow-pan': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-5%)' },
        }
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.23, 1, 0.32, 1)',
        'spring': 'cubic-bezier(0.175, 0.885, 0.32, 1.275)'
      }
    },
  },
  plugins: [],
}
