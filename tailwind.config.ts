import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#050505',
        'bg-card': '#0d0d0d',
        'bg-elevated': '#1c1c1c',
        'border-subtle': '#1c1c1c',
        'border-mid': '#2a2a2a',
        'text-muted': '#888888',
        'text-dim': '#555555',
        'text-faint': '#444444',
      },
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'],
        display: ['"Inter"', 'sans-serif'],
      },
      fontSize: {
        'hero': 'clamp(80px, 13vw, 200px)',
        'hero-sub': 'clamp(60px, 10vw, 160px)',
        'section': 'clamp(40px, 5.5vw, 88px)',
        'big': 'clamp(36px, 5vw, 80px)',
      },
      animation: {
        'ticker': 'ticker 30s linear infinite',
        'ticker-reverse': 'ticker-reverse 30s linear infinite',
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'ticker-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
