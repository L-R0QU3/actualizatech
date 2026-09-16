/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: '#12305C',
        'navy-light': '#1B4F96',
        amber: '#D99A35',
        teal: '#1F6F63',
        ink: '#1B1F27',
        'surface-dark': '#1A2740',
        gray: {
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        },
      },
      fontFamily: {
        sans: ['Open Sans', 'Assistant', 'sans-serif'],
        heading: ['Assistant', 'sans-serif'],
      },
    },
  },
  plugins: [],
}