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
        primary: {
          DEFAULT: "var(--color-primary)",
          dark: "var(--color-primary-dark)",
        },
        accent: "var(--color-accent)",
        surface: "rgba(255, 255, 255, 0.9)",
        muted: "#8aa099",
      },
      boxShadow: {
        soft: "0 20px 45px -30px rgba(17, 141, 103, 0.45)",
      },
      borderRadius: {
        "2.5xl": "1.25rem",
      },
      fontFamily: {
        sans: ["var(--font-app-sans)", "system-ui", "sans-serif"],
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseIn: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.04)" },
        },
      },
      animation: {
        "fade-in-up": "fadeInUp 0.6s ease-out both",
        "pulse-in": "pulseIn 2.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
