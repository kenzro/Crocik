/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'jungle-green': '#659E1D',
        'forest-green': '#3B591B',
        'golden-yellow': '#F2B629',
        'safari-khaki': '#C09E6B',
        'rusty-crimson': '#8F261C',
        'warm-amber': '#D47B24',
        'earthy-brown': '#6E4523',
        'river-blue': '#5BA4CF',
        'cream-bg': '#F7F4ED',
        'text-dark': '#1E1E1E',
        'text-muted': '#6F767E',
      },
      fontFamily: {
        heading: ['Fredoka', 'Baloo 2', 'sans-serif'],
        body: ['Nunito', 'Plus Jakarta Sans', 'sans-serif'],
        accent: ['Caveat', 'Pacifico', 'cursive'],
      },
    },
  },
  plugins: [],
};

