/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210, 90%, 50%)',
        accent: 'hsl(140, 60%, 55%)',
        surface: 'hsl(0, 0%, 100%)',
        background: 'hsl(214, 30%, 98%)',
        border: 'hsl(220, 15%, 85%)',
        'text-primary': 'hsl(220, 15%, 20%)',
        'text-secondary': 'hsl(220, 15%, 40%)',
        dark: {
          background: 'hsl(220, 15%, 8%)',
          surface: 'hsl(220, 15%, 12%)',
          border: 'hsl(220, 15%, 20%)',
          'text-primary': 'hsl(220, 15%, 95%)',
          'text-secondary': 'hsl(220, 15%, 70%)'
        }
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px'
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px'
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 15%, 10%, 0.08)',
        'modal': '0 16px 48px hsla(220, 15%, 10%, 0.16)'
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.215, 0.610, 0.355, 1.000)',
        'slide-up': 'slideUp 400ms cubic-bezier(0.215, 0.610, 0.355, 1.000)'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        }
      }
    },
  },
  plugins: [],
  darkMode: 'class'
}