import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        oxblood: {
          DEFAULT: "#6B0F1A",
          dark: "#4A0B12",
          light: "#8B1525",
          muted: "#9B3A47",
          pale: "#F5E8EA",
        },
        cream: "#F7F4EF",
        "off-white": "#FAFAF8",
        "warm-gray": "#E8E4DE",
        "mid-gray": "#C4BDB4",
        "text-gray": "#8A8178",
        regal: "#1A1410",
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Tenor Sans", "sans-serif"],
        light: ["Raleway", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.3em",
        widest3: "0.35em",
      },
    },
  },
  plugins: [],
};

export default config;
