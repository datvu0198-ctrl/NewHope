/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      fontFamily: {
        brand: ['Pacifico', 'cursive'],
        heading: ['Quicksand', 'sans-serif'],
        body: ['Nunito', 'sans-serif'],
      },

      colors: {
        green: {
          primary: '#4E8B5F',
          light: '#7FB77E',
          pale: '#A4D0A4',
          bg: '#E8F5E3',
          dark: '#2F3E34',
        },
      },

      borderRadius: {
        '4xl': '2rem',
      },

      animation: {
        float: 'float 4s ease-in-out infinite',
        blob: 'blob 8s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },

      keyframes: {
        float: {
          '0%, 100%': {
            transform: 'translateY(0px)',
          },

          '50%': {
            transform: 'translateY(-12px)',
          },
        },

        blob: {
          '0%, 100%': {
            borderRadius:
              '60% 40% 30% 70% / 60% 30% 70% 40%',
          },

          '50%': {
            borderRadius:
              '30% 60% 70% 40% / 50% 60% 30% 60%',
          },
        },
      },
    },
  },

  plugins: [],
}