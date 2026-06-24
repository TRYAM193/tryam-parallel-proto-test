/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  darkMode: ['class', '[data-theme="dark"]'], // Enable dark mode based on data-theme attribute
  theme: {
    extend: {
      colors: {
        'brand-primary': {
          DEFAULT: '#FF5722',
          dark: '#FFA07A' // Lighter orange for dark mode for better contrast
        },
        'brand-white': {
          DEFAULT: '#FFFFFF',
          dark: '#F0F0F0' // Slightly off-white for dark mode
        },
        'brand-dark-bg': '#1A1A1A',
        'brand-light-bg': '#FFFFFF',
        'brand-text-light': '#333333',
        'brand-text-dark': '#E0E0E0'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // As per UI Designer
        mono: ['JetBrains Mono', 'monospace'] // As per UI Designer
      },
      spacing: { // As per UI Designer specification
        '1': '0.25rem',
        '2': '0.5rem',
        '3': '0.75rem',
        '4': '1rem',
        '6': '1.5rem',
        '8': '2rem',
        '12': '3rem',
        '16': '4rem'
      },
      boxShadow: { // As per UI Designer specification
        sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
        lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)'
      }
    }
  },
  plugins: []
};
