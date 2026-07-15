/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        agri: {
          green: "#16A34A",
          blue: "#0EA5E9",
          yellow: "#FACC15",
          orange: "#F97316",
          ink: "#0F172A",
          field: "#F7F9EF"
        }
      },
      boxShadow: {
        soft: "0 18px 48px rgba(15, 23, 42, 0.10)"
      },
      fontFamily: {
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
