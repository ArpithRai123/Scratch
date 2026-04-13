/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mscoOrange: '#ff6600',
        mscoBlue:  '#004c8f', // Kept original blue
        mscoGreen: '#83b735',
        mscoDark:  '#1e293b', // Slate 800 instead of 900
        mscoLight: '#fafafa', // Light grey/white
        mscoNavy:  '#001e40', // Deep corporate navy
        accent: {
          indigo: '#4f46e5',
          violet: '#7c3aed',
          amber:  '#f59e0b',
          rose:   '#f43f5e',
          cyan:   '#06b6d4',
        }
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        lato:    ['Lato', 'sans-serif'],
        inter:   ['Inter', 'sans-serif'],
      },
      keyframes: {
        'fade-in-up': {
          '0%':   { opacity: '0', transform: 'translateY(24px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'blob': {
          '0%':   { transform: 'translate(0px, 0px) scale(1)' },
          '33%':  { transform: 'translate(40px, -60px) scale(1.15)' },
          '66%':  { transform: 'translate(-30px, 30px) scale(0.85)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
        'slow-zoom': {
          '0%':   { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.1)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-14px)' },
        },
        'shimmer': {
          '100%': { transform: 'translateX(100%)' },
        },
        'spin-slow': {
          '0%':   { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 18px rgba(131,183,53,0.5)' },
          '50%':      { opacity: '0.85', boxShadow: '0 0 36px rgba(131,183,53,0.8)' },
        },
        'count-up': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%':      { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        'fade-in-up':     'fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in':        'fade-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'blob':           'blob 10s infinite cubic-bezier(0.45, 0.05, 0.55, 0.95)',
        'slow-zoom':      'slow-zoom 24s infinite alternate ease-in-out',
        'float':          'float 6s ease-in-out infinite',
        'shimmer':        'shimmer 2.5s infinite linear',
        'spin-slow':      'spin-slow 20s linear infinite',
        'pulse-glow':     'pulse-glow 2.5s ease-in-out infinite',
        'count-up':       'count-up 0.6s ease both',
        'gradient-shift': 'gradient-shift 6s ease infinite',
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        'smooth': 'cubic-bezier(0.23, 1, 0.32, 1)',
        'bounce': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      boxShadow: {
        'ultra':      '0 40px 80px -20px rgba(0,76,143,0.2), 0 20px 40px -10px rgba(0,76,143,0.12)',
        'glass':      '0 8px 32px 0 rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.8)',
        'glass-dark': '0 8px 32px 0 rgba(0,0,0,0.35)',
        'card':       '0 2px 8px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        'card-hover': '0 20px 50px rgba(0,0,0,0.12), 0 8px 24px rgba(0,0,0,0.06)',
        'glow-blue':  '0 0 0 1px rgba(0,76,143,0.15), 0 8px 32px rgba(0,76,143,0.35)',
        'glow-green': '0 0 0 1px rgba(131,183,53,0.2), 0 8px 32px rgba(131,183,53,0.4)',
        'inner-glow': 'inset 0 1px 0 rgba(255,255,255,0.15)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'mesh-blue': 'radial-gradient(at 40% 20%, hsla(212,100%,30%,1) 0, transparent 50%), radial-gradient(at 80% 0%, hsla(160,60%,40%,1) 0, transparent 50%), radial-gradient(at 0% 50%, hsla(220,80%,20%,1) 0, transparent 50%)',
      },
    },
  },
  plugins: [],
}
