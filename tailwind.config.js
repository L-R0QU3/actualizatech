/** @type {import('tailwindcss').Config} */
// Paleta "Puerto": inspirada en Valparaíso.
// Tinta (azul del puerto), Mar (verde agua), Cerro (amarillo de las casas), Niebla (fondo claro).
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: '#0C2740',
        'navy-light': '#164A73',
        ink: '#14202B',
        'surface-dark': '#10243A',
        niebla: '#EDF1F4',
        teal: {
          DEFAULT: '#0E7C74',
          50: '#E7F4F2',
          100: '#CDEAE6',
          400: '#2BA197',
          500: '#0E7C74',
          600: '#0B6A63',
          700: '#09574F',
          900: '#053A35',
        },
        amber: {
          DEFAULT: '#F0A81E',
          50: '#FEF6E4',
          100: '#FCE9BF',
          400: '#F5BC4B',
          500: '#F0A81E',
          600: '#B97A07',
          700: '#8A5A00',
          900: '#4A3000',
        },
        gray: {
          50: '#F7F9FA',
          100: '#EEF1F4',
          200: '#E1E6EB',
          300: '#C9D1D9',
          400: '#94A0AD',
          500: '#66737F',
          600: '#4C5864',
          700: '#36414C',
          800: '#1E2A36',
          900: '#121B24',
        },
      },
      fontFamily: {
        sans: ['"Figtree Variable"', 'system-ui', 'sans-serif'],
        heading: ['"Bricolage Grotesque Variable"', '"Figtree Variable"', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(12,39,64,0.06), 0 1px 1px rgba(12,39,64,0.04)',
        lift: '0 18px 40px -18px rgba(12,39,64,0.35)',
        frame: '0 40px 80px -30px rgba(4,16,28,0.65)',
      },
      keyframes: {
        rise: { from: { opacity: '0', transform: 'translateY(18px)' }, to: { opacity: '1', transform: 'none' } },
        pop: { '0%': { opacity: '0', transform: 'translateY(10px) scale(.96)' }, '100%': { opacity: '1', transform: 'none' } },
        pulseDot: { '0%,100%': { boxShadow: '0 0 0 0 rgba(43,161,151,.55)' }, '70%': { boxShadow: '0 0 0 8px rgba(43,161,151,0)' } },
        typing: { '0%,80%,100%': { opacity: '.25', transform: 'translateY(0)' }, '40%': { opacity: '1', transform: 'translateY(-2px)' } },
      },
      animation: {
        rise: 'rise .8s cubic-bezier(.2,.7,.2,1) both',
        pop: 'pop .6s cubic-bezier(.2,.7,.2,1) both',
        'pulse-dot': 'pulseDot 2s ease-out infinite',
        typing: 'typing 1.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
