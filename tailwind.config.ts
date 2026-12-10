import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FAF7F2',
          100: '#F2EBE0',
          200: '#E4D4BE',
          300: '#D4BC9A',
          400: '#BF9156', // Archi Brown/Bronze matching Villa Serenata logo
          500: '#B5864C',
          600: '#9A6F3B',
          700: '#7C572D',
          800: '#5E4121',
          900: '#422D16',
        },
        archi: {
          bg: '#18191B',
          dark: '#111214',
          card: '#202225',
          border: '#2A2D32',
          muted: '#9CA3AF',
          accent: '#BF9156',
        },
        sand: {
          50: '#FDFBF7',
          100: '#FAF7F2',
          200: '#F4EFEA',
          300: '#EAE2D8',
          400: '#D5C8B8',
          500: '#B8A590',
        },
        charcoal: {
          800: '#1E242B',
          850: '#181E24',
          900: '#12161A',
          950: '#0B0E11',
        },
        emerald: {
          900: '#14271F',
          950: '#0C1B14',
        },
      },
      fontFamily: {
        serif: ["var(--font-poppins)", "Poppins", "sans-serif"],
        sans: ["var(--font-poppins)", "Poppins", "sans-serif"],
      },
      boxShadow: {
        'luxury': '0 20px 40px -15px rgba(0, 0, 0, 0.08), 0 0 1px 1px rgba(0, 0, 0, 0.04)',
        'luxury-lg': '0 30px 60px -20px rgba(0, 0, 0, 0.15), 0 0 1px 1px rgba(0, 0, 0, 0.05)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};

export default config;
