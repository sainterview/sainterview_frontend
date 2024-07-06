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
    "text-green-500",
    "text-blue-600",
    "text-yellow-500",
    "text-purple-500",
    "text-pink-500",
    "text-orange-500",
    "text-teal-500",
    "text-indigo-500",
    "text-gray-500",
    "border-red-500",
    "border-blue-500",
    "border-green-500",
    "border-yellow-500",
    "border-purple-500",
    "border-pink-500",
    "border-orange-500",
    "border-teal-500",
    "border-indigo-500",
    "border-gray-500",
  ],
  plugins: [],
};
export default config;
