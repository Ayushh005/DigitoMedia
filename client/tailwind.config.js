/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        kx: {
          canvas: '#F8F8F6',
          surface: '#FFFFFF',
          deep: '#F0EFEA',
          ink: '#121212',
          ink2: '#3A3A36',
          mute: '#66665F',
          sub: '#6F6F68',
          brand: '#7C3AED',
          foot: '#0E0E0F',
          footInk: '#A8A8A0',
          footHi: '#E6E6E0',
        },
      },
      fontFamily: {
        serif: ['"Newsreader"', 'Georgia', 'serif'],
        sans: ['"Inter"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
};
