/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: '#ff5a00',
        dark: '#121212',
        'dark-light': '#1d1d1d',
        'gray-custom': '#2e2e2e',
        'gray-mid': '#5b5c5d',
        'gray-text': '#8f8f8f',
        'gray-border': '#c2c2c2',
        'gray-light': '#ebebeb',
        'gray-bg': '#f5f5f5',
      },
      fontFamily: {
        actay: ['Actay', 'sans-serif'],
        arimo: ['Arimo', 'sans-serif'],
        lora: ['Lora', 'serif'],
        roboto: ['Roboto', 'sans-serif'],
      },
      maxWidth: {
        'container': '1440px',
      },
    },
  },
  plugins: [],
}
