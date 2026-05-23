/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    '@tailwindcss/postcss': {}, // C'est ici que le nom change
    autoprefixer: {},
  },
};

export default config;