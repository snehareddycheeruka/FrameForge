/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        accent: { DEFAULT: '#534AB7', dark: '#7F77DD' },
        accentbg: { DEFAULT: '#EEEDFE', dark: '#26215C' },
        success: '#1D9E75',
        danger: '#E24B4A',
      },
      borderRadius: {
        sm: '8px',
        md: '12px',
        lg: '16px',
      },
    },
  },
  plugins: [],
};
