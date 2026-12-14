import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#073B78',
          primary: '#0878E8',
          secondary: '#2F8FF5',
          light: '#EAF3FF',
          bg: '#F7FAFF',
          text: '#10233F',
          muted: '#64748B',
          success: '#08A957',
        },
      },
      fontFamily: {
        sans: ['var(--font-manrope)', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 30px -10px rgba(7, 59, 120, 0.08)',
        'card-hover': '0 18px 40px -12px rgba(8, 120, 232, 0.16)',
      },
    },
  },
  plugins: [],
};

export default config;

