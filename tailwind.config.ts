import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gc: {
          black: '#000000',
          darkbg: '#1a0a2e',
          purple: '#8B00FF',
          green: '#39FF14',
          yellow: '#FFFF00',
          hotpink: '#FF1493',
          cyan: '#00FFFF',
          red: '#FF0000',
          orange: '#FF6600',
          lime: '#00FF00',
          blue: '#0000FF',
          silver: '#C0C0C0',
          darkgray: '#333333',
        },
      },
      fontFamily: {
        comic: ['"Comic Sans MS"', '"Comic Sans"', 'cursive'],
        pixel: ['"Press Start 2P"', 'monospace'],
        display: ['"Impact"', '"Arial Black"', 'sans-serif'],
        mono: ['"Courier New"', 'monospace'],
      },
      animation: {
        'marquee': 'marquee 20s linear infinite',
        'blink': 'blink 1s step-end infinite',
        'rainbow': 'rainbow 3s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
        'fire-flicker': 'fire-flicker 0.15s infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        rainbow: {
          '0%': { color: '#FF0000' },
          '17%': { color: '#FF6600' },
          '33%': { color: '#FFFF00' },
          '50%': { color: '#00FF00' },
          '67%': { color: '#0000FF' },
          '83%': { color: '#8B00FF' },
          '100%': { color: '#FF0000' },
        },
        'fire-flicker': {
          '0%': { opacity: '1' },
          '25%': { opacity: '0.85' },
          '50%': { opacity: '0.95' },
          '75%': { opacity: '0.9' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
