/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          light: '#F5D485',
          main: '#C9A84C',
          deep: '#A07830',
          dark: '#6B4F1F'
        },
        ink: {
          rich: '#0A0A0A',
          card: '#111111',
          soft: '#1A1A1A',
          line: '#222222'
        },
        cream: '#F8F2E4'
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['Raleway', 'sans-serif']
      },
      animation: {
        shimmer: 'shimmer 3s linear infinite',
        marquee: 'marquee 30s linear infinite',
        'gold-pulse': 'goldPulse 4s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite'
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        },
        goldPulse: {
          '0%, 100%': { opacity: 0.4 },
          '50%': { opacity: 0.8 }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' }
        }
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #F5D485 0%, #C9A84C 50%, #A07830 100%)',
        'gold-shine': 'linear-gradient(110deg, transparent 30%, rgba(245,212,133,0.5) 50%, transparent 70%)'
      }
    }
  },
  plugins: []
}
