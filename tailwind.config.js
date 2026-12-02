/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#58CC02', 'dark-green': '#58A700', blue: '#1CB0F6',
        red: '#FF4B4B', orange: '#FF9600', purple: '#CE82FF', yellow: '#FFC800',
        surface: '#F7F7F7', ink: '#4B4B4B', muted: '#AFAFAF', line: '#E5E5E5'
      },
      fontFamily: { sans: ['Nunito', 'sans-serif'], mono: ['JetBrains Mono', 'monospace'] },
      boxShadow: { press: '0 4px 0 #58A700', 'press-blue': '0 4px 0 #1899D6', 'press-gray': '0 4px 0 #E5E5E5' }
    }
  },
  plugins: []
};
