export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#BE185D',
          50: '#faedf2',
          100: '#f5dae5',
          200: '#eab5cb',
          700: '#851141',
        },
        paper: '#f8fafc',
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        target: ['var(--font-target)'],
      },
    },
  },
  plugins: [],
};
