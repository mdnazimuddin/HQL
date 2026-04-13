/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bronze: {
          900: "#7a4300", // Deepest (Text)
          800: "#965200",
          700: "#b56300", // Primary Brand (Logo Color)
          600: "#d97706",
          500: "#b56300", // Main Interactive
          400: "#fbbf24",
          100: "#fef3c7",
          50: "#fffbeb",
          DEFAULT: "#b56300",
        },
        champagne: {
          500: "#d4af37", // Gold Accents
          300: "#f3e2b3", // Soft Gold
          100: "#faeec7", // Highlight
          DEFAULT: "#d4af37",
        },
        cream: {
            500: "#fffbf2",
            DEFAULT: "#fffbf2"
        },
        bone: {
            500: "#fcf4e9",
            DEFAULT: "#fcf4e9"
        },
        sunset: {
            500: "#f97316", // Warmth
            DEFAULT: "#f97316"
        }
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-montserrat)", "sans-serif"],
      },
      borderRadius: {
        'lg': '16px',
        'xl': '24px',
        '2xl': '32px',
        '3xl': '48px',
      },
      backgroundImage: {
          'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
          'hero-glow': 'conic-gradient(from 180deg at 50% 50%, #fcf4e9 0deg, #fffbf2 180deg, #fcf4e9 360deg)',
      }
    },
  },
  plugins: [require("tailwindcss-animate")],
};
