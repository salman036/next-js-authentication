/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./app/**/*.{js,ts,jsx,tsx,mdx}",   // App Router pages/layouts
      "./pages/**/*.{js,ts,jsx,tsx,mdx}", // If you still use /pages
      "./components/**/*.{js,ts,jsx,tsx,mdx}", // Components folder
      "./src/**/*.{js,ts,jsx,tsx,mdx}",   // If you’re using /src structure
    ],
    theme: {
      extend: {
        fontFamily: {
          sans: ['Inter', 'sans-serif'],
        },
        keyframes: {
          bounceY: {
            '0%': { transform: 'translateY(0)' },
            '50%': { transform: 'translateY(100px)' },
            '100%': { transform: 'translateY(200px)' },
          },
        },
        animation: {
          bounceY: 'bounceY 1s infinite',
        },
      },
    },
    plugins: [],
  };