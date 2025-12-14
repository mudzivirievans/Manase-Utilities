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
        primary: {
          DEFAULT: "#1a4d3a",
          light: "#2d6b52",
          dark: "#0f2e22",
        },
        secondary: {
          DEFAULT: "#d4af37",
          light: "#e5c869",
          dark: "#b8941f",
        },
        accent: {
          DEFAULT: "#6b4423",
          light: "#8b5a3a",
          dark: "#4d2f16",
        },
        parchment: {
          DEFAULT: "#f5f1e8",
          light: "#faf8f3",
          dark: "#e8e0d0",
        },
      },
      fontFamily: {
        display: ["Georgia", "Times New Roman", "serif"],
        body: ["-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;


