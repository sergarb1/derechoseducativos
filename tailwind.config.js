/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Identidad principal
        petrol: {
          50:  '#eef4f7',
          100: '#d5e6ed',
          200: '#aeccdb',
          300: '#7aafc5',
          400: '#4d8fa9',
          500: '#2d6e88',  // petróleo principal
          600: '#245970',
          700: '#1b4356',
          800: '#122e3c',
          900: '#091820',
        },
        // Turquesa: información y navegación
        teal: {
          50:  '#edfafa',
          100: '#d5f5f6',
          200: '#afecee',
          300: '#7edce2',
          400: '#16bdca',
          500: '#0694a2',
          600: '#047481',
          700: '#036672',
          800: '#05505c',
          900: '#014451',
        },
        // Marfil: fondo principal
        ivory: {
          50:  '#fefdfb',
          100: '#fdf9f3',
          200: '#faf3e7',
          300: '#f5ebd5',
          400: '#ecdcb8',
          500: '#e0c990',
        },
        // Amarillo suave: advertencias
        amber: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
        // Rojo moderado: alertas
        alert: {
          50:  '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'serif'],
        outfit: ['Outfit', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            color: theme('colors.gray.800'),
            a: {
              color: theme('colors.petrol.600'),
              '&:hover': { color: theme('colors.petrol.800') },
            },
            'h1, h2, h3, h4': {
              color: theme('colors.petrol.800'),
              fontFamily: theme('fontFamily.serif').join(', '),
            },
          },
        },
      }),
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
