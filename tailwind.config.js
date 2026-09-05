/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Colores base de Actualizatech
        navy: '#12213B',
        amber: '#E2A63B',
        teal: '#1F6F63',
        ink: '#1B1F27',
        gray: '#5B6472',
        'surface-dark': '#1A2740',
        // Paleta de grises estándar para Tailwind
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