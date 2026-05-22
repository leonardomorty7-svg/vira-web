/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        vira: {
          navy: '#071827',
          teal: '#0F766E',
          mint: '#34D399',
          silver: '#CBD5E1',
          ice: '#F8FAFC',
          amber: '#E89B6B',
          'amber-deep': '#C97A4E',
          ember: '#D9743A',
          cream: '#F7F3DC',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['General Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
      },
      boxShadow: {
        'panel': '0 -20px 80px -20px rgba(0,0,0,0.1), 0 0 1px rgba(0,0,0,0.05)',
        '3xl': '0 35px 60px -15px rgba(0, 0, 0, 0.3)',
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '2rem',
          lg: '4rem',
          xl: '5rem',
          '2xl': '6rem',
        },
      },
    },
  },
  plugins: [],
}
