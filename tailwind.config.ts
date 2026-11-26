import type { Config } from 'tailwindcss';

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#050505',
        fg: '#f4f0e9',
        muted: '#96918a',
        line: '#242321',
        accent: {
          DEFAULT: '#ff4b25',
          glow: '#ff542b',
          dark: '#7b1f0f',
        },
      },
      fontFamily: {
        hero: ['"Syne"', '"Space Grotesk"', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config;
