import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: {
          DEFAULT: "#0F2D52",
          dark: "#07172B",
          light: "#183C69",
        },
        emerald: {
          DEFAULT: "#2E8B57",
          light: "#3DA86B",
        },
        gold: {
          DEFAULT: "#F4B400",
          light: "#FFC72C",
        },
      },
      fontFamily: {
        heading: ["var(--font-poppins)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
