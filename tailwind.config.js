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
        khaki: {
          light: '#e6e0d4',
          medium: '#d4caba',
          muted: '#b8ab97',
          main: '#a39171',
          dark: '#8a7b5d',
          deep: '#6e624b',
          bg: '#ffffff',
          buttonBg: '#fbfaf8',
          text: '#111111'
        }
      },
      fontFamily: {
        serif: ['"Times New Roman"', 'Times', 'serif'],
        mono: ['monospace', 'Fira Code', 'Courier New']
      }
    },
  },
  plugins: [],
}
