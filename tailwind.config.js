/** @type {import('tailwindcss').Config} */

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        'dmg-purple': '#4C1D95',
        'dmg-pink': '#EC4899',
        'dmg-amber': '#F59E0B',
        'dmg-dark': '#0F0A1F',
        'dmg-card': 'rgba(255, 255, 255, 0.05)',
      },
      fontFamily: {
        display: ['"ZCOOL KuaiLe"', '"Noto Sans SC"', 'cursive'],
        sans: ['"Noto Sans SC"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      boxShadow: {
        'neon-pink': '0 0 30px rgba(236, 72, 153, 0.3)',
        'neon-purple': '0 0 30px rgba(124, 58, 237, 0.3)',
      },
    },
  },
  plugins: [],
};
