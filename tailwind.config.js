/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#FF7EAB',
          DEFAULT: '#FF4D8D',
          dark: '#E6397A',
        },
        secondary: {
          light: '#FFF0F5',
          DEFAULT: '#FFB6C1',
          dark: '#E0A3AD',
        },
        accent: {
          DEFAULT: '#FF1493',
        },
        brand: {
          gold: '#D4AF37',
          silver: '#C0C0C0',
        }
      },
      fontFamily: {
        playfair: ["'Playfair Display'", "serif"],
        outfit: ["'Outfit'", "sans-serif"],
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
        '5xl': '3rem',
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'scale-in': 'scaleIn 0.5s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
