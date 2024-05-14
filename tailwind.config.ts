import type { Config } from "tailwindcss";
const colors = require("tailwindcss/colors");

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        ...colors,
        primary: "#161819",
        secondary: " #7B61FF",
      },
      boxShadow: {
        "custom-md": "0px 6px 25px 0px rgba(0, 0, 0, 0.15)",
      },
    },
  },
  safelist: [
    "bg-gray-100",
    "bg-green-100",
    "bg-orange-100",
    "bg-pink-100",
    "bg-purple-100",
    "bg-blue-100",
    "bg-gray-600",
    "bg-green-600",
    "bg-orange-600",
    "bg-pink-600",
    "bg-purple-600",
    "text-gray-600",
    "text-green-600",
    "text-orange-600",
    "text-pink-600",
    "text-purple-600",
    "text-blue-600",
  ],
  plugins: [],
};
export default config;
