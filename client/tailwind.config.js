/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        chess: {
          bg: '#0f0f13',
          surface: '#1a1a24',
          surfaceHover: '#22222e',
          border: '#2a2a3a',
          primary: '#81b64c',
          primaryHover: '#9cc865',
          accent: '#5b8def',
          danger: '#e74c3c',
          warning: '#f39c12',
          text: '#e8e8ed',
          textMuted: '#8a8a9a',
          light: '#eeeed2',
          dark: '#769656',
          lightHover: '#f4f4c4',
          darkHover: '#8ba868',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'fade-in': 'fadeIn 0.2s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
      },
      keyframes: {
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      boxShadow: {
        'glow': '0 0 20px rgba(129, 182, 76, 0.3)',
        'glow-lg': '0 0 40px rgba(129, 182, 76, 0.4)',
      },
    },
  },
  plugins: [],
};
