// Tailwind config used to precompile the CSS inlined in index.html.
// Regenerate after adding new Tailwind classes:
//   npx tailwindcss@3.4 -c tailwind.config.cjs --minify
// then paste the output between the TAILWIND:START / TAILWIND:END markers.
module.exports = {
  content: ['./public/index.html'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Fraunces', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        espresso: {
          950: '#120D0A',
          900: '#1C1410',
          850: '#241A15',
          800: '#2E211B',
          700: '#423027',
        },
        parchment: {
          50: '#FAF7F2',
          100: '#F4EFE6',
          200: '#E8DEC8',
          300: '#D6C5A9',
        },
        crema: {
          400: '#E09F5A',
          500: '#C87D32',
          600: '#A66220',
          700: '#8A4F17',
        },
      },
    },
  },
};
