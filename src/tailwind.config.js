/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./src/**/*.{js,jsx,ts,tsx}", // Garanta que o Tailwind leia seus arquivos
    ],
    theme: {
      extend: {
        colors: {
          'dark-navy': '#0A192F', // Fundo Principal
          'navy': '#112240',      // Fundo Secundário (Cards)
          'light-text': '#CCD6F6', // Texto Principal
          'mid-text': '#8892B0',   // Texto Secundário
          'accent': '#64FFDA',      // Destaque (Neon)
        },
      },
    },
    plugins: [],
  }