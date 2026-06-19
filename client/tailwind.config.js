/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // colors picked up from kidrove website for matching the look
        brandPink: "#ec4899",
        brandTeal: "#14b8a6",
        brandPurple: "#8b5cf6",
        brandOrange: "#f59e0b",
        darkText: "#1f2937",
      },
      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
}
