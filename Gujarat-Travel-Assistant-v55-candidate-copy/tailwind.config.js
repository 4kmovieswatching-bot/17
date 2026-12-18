/** Tailwind v3 config for the Surat Explorer page only. */
module.exports = {
  // Every class becomes ".surat-root .class", so nothing outside the Surat page is touched.
  important: '.surat-root',
  // Only the Surat files are scanned.
  content: [
    './src/app/surat/**/*.{js,jsx}',
    './src/components/SuratExplorer.jsx',
    './src/components/SuratChrome.jsx',
    './src/components/SuratModals.jsx',
    './src/components/StopCard.jsx',
    './src/components/DaySection.jsx',
    './src/components/FoodAndMarkets.jsx',
    './src/components/BudgetEstimator.jsx',
    './src/components/TripSidebar.jsx',
    './src/components/Toasts.jsx',
    './src/components/SafeImage.jsx',
  ],
  // Keep the rest of the site's styles (globals.css) as they are.
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        navy: { deep: '#0b2350', DEFAULT: '#1b3a7a', light: '#24478f' },
        gold: { DEFAULT: '#f28c1b', hover: '#d9730a' },
        cream: '#fdf1dc',
      },
    },
  },
  plugins: [],
};
