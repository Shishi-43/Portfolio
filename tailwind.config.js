/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          900: '#1a1a1a',
          800: '#2b2b2b',
          700: '#3f3f3f',
          600: '#5a5a5a',
          500: '#7a7a7a',
        },
        paper: {
          50: '#ffffff',
          100: '#fafafa',
          200: '#f4f4f4',
          300: '#ececec',
          400: '#e2e2e2',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        display: ['"Fraunces"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
