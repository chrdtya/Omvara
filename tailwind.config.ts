import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Warm ivory background, charcoal text, forest-olive accent, warm stone support.
        ivory: { DEFAULT: "#F6F2EA", deep: "#EEE8DC" },
        stone: { DEFAULT: "#D9CFBF", light: "#E7DFD2", dark: "#A89A84" },
        charcoal: { DEFAULT: "#1E1D1A", soft: "#3A3833", muted: "#6B675E" },
        forest: { DEFAULT: "#2F3B2C", light: "#4A5A43", olive: "#6E7558" },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans Variable"', "system-ui", "sans-serif"],
        serif: ['"Fraunces Variable"', "Georgia", "serif"],
      },
      letterSpacing: { label: "0.18em" },
      maxWidth: { site: "86rem" },
    },
  },
  plugins: [],
};

export default config;
