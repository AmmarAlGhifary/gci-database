/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gci: {
          main: '#0a0c10',
          panel: '#12151c',
          border: '#2a3241',
          textMain: '#c9d1d9',
          textMuted: '#8b949e',
          accent: '#58a6ff',
          danger: '#f85149',
          level7: '#d2a8ff',
          level6: '#ff7b72',
          level5: '#ffa657',
          level4: '#e3b341',
          level3: '#3fb950',
          level2: '#58a6ff',
          level1: '#8b949e',
        }
      },
      fontFamily: {
        mono: ['Courier', 'Fira Code', 'Roboto Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}
