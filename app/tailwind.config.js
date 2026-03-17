/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/renderer/src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#080812',
          secondary: '#0F0F20',
          card: '#14142A',
          hover: '#1C1C38'
        },
        border: {
          subtle: '#1E1E40',
          DEFAULT: '#2A2A55'
        },
        accent: {
          violet: '#7C3AED',
          'violet-light': '#9F67FF',
          cyan: '#06B6D4',
          'cyan-light': '#22D3EE'
        },
        text: {
          primary: '#F1F5F9',
          secondary: '#94A3B8',
          muted: '#475569'
        },
        category: {
          coding: '#7C3AED',
          browsing: '#F59E0B',
          communication: '#06B6D4',
          entertainment: '#EF4444',
          productivity: '#10B981',
          terminal: '#84CC16',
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
          '0%': { boxShadow: '0 0 5px #7C3AED40' },
          '100%': { boxShadow: '0 0 20px #7C3AED80, 0 0 40px #7C3AED30' }
        }
      }
    }
  },
  plugins: []
}
