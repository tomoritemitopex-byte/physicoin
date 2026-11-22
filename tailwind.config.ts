import type { Config } from 'tailwindcss';
import { tailwindColors } from './lib/adapters/theme';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ...tailwindColors() as Record<string, string | Record<string, string>>,
        campus: {
          DEFAULT: '#0b0b0b',
          sky: '#c6f135',
          brick: '#ff5a3c',
          stone: '#a8a29a',
        }
      },
      fontFamily: {
        mono: ['var(--font-mono)', 'JetBrains Mono', 'monospace'],
        sans: ['var(--font-ui)', 'Inter', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Arial Black', 'system-ui', 'sans-serif'],
        // Inverted-audit P1 (K-D3): `font-inter` was used in layouts but never
        // defined here — only worked via inline style. Now a real utility.
        inter: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        fredoka: ['var(--font-fredoka)', 'Fredoka', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
      },
      boxShadow: {
        'campus': '0 8px 32px rgba(12,30,58,0.28), inset 0 1px 0 rgba(255,255,255,0.06)',
        'glow-sky': '0 8px 24px rgba(3,105,161,0.35)',
        'brutal': '5px 5px 0 #c6f135',
        'brutal-ink': '5px 5px 0 #0b0b0b',
        'brutal-sm': '3px 3px 0 #c6f135',
      },
      transform: {
        'road-parallax': 'perspective(1000px) rotateX(3deg) translateZ(0)',
      },
    },
  },
  plugins: [],
};

export default config;