/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 20%, 98%)',
        text: 'hsl(220, 30%, 20%)',
        accent: 'hsl(140, 60%, 45%)',
        danger: 'hsl(0, 80%, 50%)',
        primary: 'hsl(210, 70%, 50%)',
        success: 'hsl(140, 60%, 45%)',
        surface: 'hsl(0, 0%, 100%)',
        warning: 'hsl(30, 80%, 50%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 30%, 20%, 0.1)',
        'modal': '0 16px 32px hsla(220, 30%, 20%, 0.2)',
      },
      animation: {
        'pulse-slow': 'pulse 3s infinite',
        'fade-in': 'fadeIn 0.25s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}