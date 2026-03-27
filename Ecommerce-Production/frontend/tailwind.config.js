/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef6ff',
          100: '#d8eaff',
          500: '#2563eb',
          700: '#1d4ed8',
          900: '#172554'
        }
      },
      boxShadow: {
        soft: '0 10px 40px rgba(37, 99, 235, 0.08)'
      }
    }
  },
  plugins: []
};
