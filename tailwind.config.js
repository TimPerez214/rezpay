/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        hyattDark: "#0F172A",     // deep slate/navy
        hyattAccent: "#E11D48",   // Hyatt-style red accent
        snowflakeBlue: "#29B5E8",
        dashboardBg: "#F8FAFC",
      },
    },
  },
  plugins: [],
}