/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      animation: {
        'spin-slow':        'spin 30s linear infinite',
        'spin-slow-rev':    'spin 20s linear infinite reverse',
        'fade-in':          'fadeIn 0.8s ease-out forwards',
        'fade-in-delay':    'fadeIn 0.8s ease-out 0.4s forwards',
        'scale-in':         'scaleIn 0.7s ease-out forwards',
        'dot-1':            'dotPulse 1.4s ease-in-out infinite',
        'dot-2':            'dotPulse 1.4s ease-in-out 0.2s infinite',
        'dot-3':            'dotPulse 1.4s ease-in-out 0.4s infinite',
        'loader-fade-out':  'fadeOut 0.5s ease forwards',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeOut: {
          '0%':   { opacity: '1' },
          '100%': { opacity: '0' },
        },
        scaleIn: {
          '0%':   { opacity: '0', transform: 'scale(0.4)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        dotPulse: {
          '0%, 80%, 100%': { transform: 'scale(0.6)', opacity: '0.4' },
          '40%':           { transform: 'scale(1)',   opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
