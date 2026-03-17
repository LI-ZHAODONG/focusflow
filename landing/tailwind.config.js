/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#FAFAF8',
        surface: '#F3F1EC',
        card: '#EDEAE3',
        ink: {
          DEFAULT: '#1A1614',
          secondary: '#57534E',
          muted: '#A8A29E'
        },
        border: '#E2DDD6',
        amber: {
          DEFAULT: '#F59E0B',
          light: '#FCD34D',
          dark: '#D97706',
          dim: '#F59E0B18'
        },
        teal: {
          DEFAULT: '#0D9488',
          light: '#2DD4BF',
          dim: '#0D948820'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'blob': 'blob 10s ease-in-out infinite'
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        blob: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(20px, -20px) scale(1.03)' },
          '66%': { transform: 'translate(-15px, 15px) scale(0.97)' }
        }
      }
    }
  },
  plugins: []
}
