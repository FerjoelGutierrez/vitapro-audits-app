import defaultTheme from 'tailwindcss/defaultTheme';

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        vitapro: {
          blue: '#004D79',
          light: '#008ECC',
          gray: '#F2F2F2',
          white: '#FFFFFF'
        },
        status: {
          green: '#2E8B57',
          yellow: '#E0B400',
          red: '#C94C4C'
        }
      },
      fontFamily: {
        sans: ['"Inter"', ...defaultTheme.fontFamily.sans]
      }
    }
  },
  darkMode: 'class',
  plugins: []
};
