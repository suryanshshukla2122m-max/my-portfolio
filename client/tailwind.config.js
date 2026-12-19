/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        dark: "#0A0A0F",
        card: "#12121A",
        accent: "#6366F1",
      },
    },
  },
  plugins: [],
};
