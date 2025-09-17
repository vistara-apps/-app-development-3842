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
        "card-hover": "0 4px 16px hsla(0, 0%, 0%, 0.3)",
        "glow": "0 0 20px hsla(160, 70%, 50%, 0.3)",
      },
      spacing: {
        lg: "16px",
        md: "8px",
        sm: "4px",
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px hsla(160, 70%, 50%, 0.3)' },
          '50%': { boxShadow: '0 0 30px hsla(160, 70%, 50%, 0.5)' },
        },
      },
      transitionProperty: {
        'height': 'height',
        'spacing': 'margin, padding',
      },
    },
  },
  plugins: [],
}