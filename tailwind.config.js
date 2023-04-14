// tailwind.config.js

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}',
    './styles/**/*.{js,ts,jsx,tsx}',
  ],
  mode: 'jit',
  theme: {
    screens: {
      xxs: '320px',
      // => @media (min-width: 320px) { ... }
      xs: '375px',
      // => @media (min-width: 375px) { ... }
      sm: '640px',
      // => @media (min-width: 640px) { ... }

      md: '1080px',
      // => @media (min-width: 768px) { ... }

      lg: '1500px',
      // => @media (min-width: 1024px) { ... }

      xl: '1920px',
    },
  },
  plugins: [
    // eslint-disable-next-line func-names
    require('tailwind-scrollbar-hide'),
    require('tailwind-scrollbar'),
    function ({ addComponents }) {
      addComponents({
        '.container': {
          maxWidth: '100%',
          '@screen sm': {
            maxWidth: '1080px',
          },
          '@screen md': {
            maxWidth: '1080px',
          },
          '@screen lg': {
            maxWidth: '1080px',
          },
          '@screen xl': {
            maxWidth: '1080px',
          },
        },
      });
    },
  ],
};
