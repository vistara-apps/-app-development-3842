/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "hsl(220, 20%, 15%)",
        accent: "hsl(160, 70%, 50%)",
        primary: "hsl(210, 70%, 50%)",
        surface: "hsl(220, 20%, 20%)",
        "text-primary": "hsl(0, 0%, 95%)",
        "text-secondary": "hsl(0, 0%, 70%)",
      },
      borderRadius: {
        lg: "12px",
        md: "8px",
        sm: "4px",
      },
      boxShadow: {
        card: "0 2px 8px hsla(0, 0%, 0%, 0.2)",
      },
      spacing: {
        lg: "16px",
        md: "8px",
        sm: "4px",
      },
    },
  },
  plugins: [],
}