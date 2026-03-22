/** @type {import('tailwindcss').Config} */
export default {
  /** 使用 data-theme，生成 &:where([data-theme=dark], … *)，比旧版 &:is(.dark *) 更稳 */
  darkMode: ['selector', '[data-theme="dark"]'],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        display: ['Syne', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        brand: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        surface: {
          dark: '#0f172a',
          card: '#1e293b',
          border: '#334155',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        aurora: 'aurora 18s ease-in-out infinite alternate',
        'aurora-slow': 'aurora2 22s ease-in-out infinite alternate',
        drift: 'drift 24s linear infinite',
        'pulse-soft': 'pulseSoft 6s ease-in-out infinite',
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'gradient-flow': 'gradientFlow 6s ease infinite',
        /** Ken Burns on active carousel slide (subtle zoom + drift) */
        'ken-burns': 'kenBurns 14s ease-in-out infinite alternate',
        /** 三列 Deck：切换 C 位时各槽进入动画 */
        'deck-slot-left': 'deckSlotLeft 0.72s cubic-bezier(0.22, 1, 0.36, 1) both',
        'deck-slot-center': 'deckSlotCenter 0.78s cubic-bezier(0.34, 1.15, 0.52, 1) both',
        'deck-slot-right': 'deckSlotRight 0.72s cubic-bezier(0.22, 1, 0.36, 1) both',
        'caption-deck': 'captionDeck 0.55s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        aurora: {
          '0%': { opacity: '0.4', transform: 'translate(0, 0) scale(1)' },
          '100%': { opacity: '0.7', transform: 'translate(40px, -30px) scale(1.08)' },
        },
        aurora2: {
          '0%': { opacity: '0.25', transform: 'translate(0, 0) scale(1)' },
          '100%': { opacity: '0.5', transform: 'translate(-50px, 20px) scale(1.12)' },
        },
        drift: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.6' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        gradientFlow: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        kenBurns: {
          '0%': { transform: 'scale(1.03) translate(0%, 0%)' },
          '100%': { transform: 'scale(1.1) translate(-2%, -1.5%)' },
        },
        deckSlotLeft: {
          '0%': { opacity: '0', filter: 'blur(3px)', transform: 'translateX(-28px) scale(0.9)' },
          '100%': { opacity: '1', filter: 'blur(0)', transform: 'translateX(0) scale(1)' },
        },
        deckSlotCenter: {
          '0%': { opacity: '0', transform: 'translateX(36px) translateY(12px) scale(0.85)' },
          '55%': { opacity: '1' },
          '100%': { opacity: '1', transform: 'translateX(0) translateY(0) scale(1)' },
        },
        deckSlotRight: {
          '0%': { opacity: '0', filter: 'blur(3px)', transform: 'translateX(28px) scale(0.9)' },
          '100%': { opacity: '1', filter: 'blur(0)', transform: 'translateX(0) scale(1)' },
        },
        captionDeck: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(14, 165, 233, 0.25), transparent)',
        'grid-fine':
          'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
        'grid-fine-light':
          'linear-gradient(rgba(15,23,42,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.06) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
