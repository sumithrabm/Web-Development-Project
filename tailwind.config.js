/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#F7FAFC',  // Light nude/off-white
          dark: '#1A202C'
        },
        text: {
          DEFAULT: '#2D3748',  // Dark gray for light mode
          dark: '#F7FAFC'      // Light gray for dark mode
        },
        primary: {
          50: '#F5F3FF',      // Lightest purple
          100: '#EDE9FE',
          200: '#DDD6FE',
          300: '#C4B5FD',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#6B46C1',     // Our main purple
          700: '#553C9A',
          800: '#44337A',
          900: '#322659'
        },
        secondary: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E0',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#2D3748',     // Our main dark gray
          800: '#1E293B',
          900: '#0F172A'
        },
        blue: {
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif']
      },
      backdropBlur: {
        'xs': '2px'
      }
    },
  },
  plugins: [],
}

