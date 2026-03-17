/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/renderer/src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0C0A07',
          secondary: '#131009',
          card: '#1A1612',
          hover: '#221E19'
        },
        border: {
          subtle: '#2C2620',
          DEFAULT: '#3D3530'
        },
        accent: {
          amber: '#F59E0B',
          'amber-light': '#FCD34D',
          teal: '#0D9488',
          'teal-light': '#2DD4BF'
        },
        text: {
          primary: '#FAF9F6',
          secondary: '#A8A29E',
          muted: '#57534E'
        },
        category: {
          coding: '#F59E0B',
          browsing: '#3B82F6',
          communication: '#0D9488',
          entertainment: '#EF4444',
          productivity: '#22C55E',
          terminal: '#A3E635',
          system: '#6B7280',
          other: '#6B7280'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #F59E0B40' },
          '100%': { boxShadow: '0 0 20px #F59E0B80, 0 0 40px #F59E0B30' }
        }
      }
    }
  },
  plugins: []
}
