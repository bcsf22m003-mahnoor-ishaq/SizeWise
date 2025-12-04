/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // add this
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        foreground: "var(--foreground)",
        background: "var(--background)",
      },
      borderColor: {
        border: "var(--border)",
      },
    }
  },
  plugins: [],
}
