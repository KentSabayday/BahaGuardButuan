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
        night: "#08111f",
        panel: "#111d2e",
        cyanbrand: "#12b8ff",
        mintbrand: "#12c99b",
        warningbrand: "#f59e0b",
      },
      boxShadow: {
        soft: "0 18px 45px rgba(0,0,0,0.24)",
      },
    },
  },
  plugins: [],
};
export default config;
