/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#10b981',
        secondary: '#059669',
        accent: '#6ee7b7',
        danger: '#ef4444',
        warning: '#f97316',
        success: '#22c55e',
        info: '#3b82f6',
      },
      backgroundImage: {
        'eco-gradient': 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        'eco-gradient-light': 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
        'dark-gradient': 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0d374e 100%)',
      },
    },
  },
  plugins: [],
};
