import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#F5F1EB',
        'bg-warm': '#EEE9E0',
        text: '#141210',
        'text-mid': '#48403A',
        'text-dim': '#7A7168',
        'text-ghost': '#B8B0A6',
        gold: '#9A7D3A',
        'gold-dim': '#C9B078',
        'gold-pale': '#EDE3CE',
        border: '#E0DAD0',
        'border-mid': '#CBC4B8',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'sans-serif'],
        serif: ['var(--font-serif)', 'serif'],
      },
      maxWidth: {
        content: '1080px',
      },
    },
  },
  plugins: [],
}
export default config
