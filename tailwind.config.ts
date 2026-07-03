import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#07111f",
        ocean: "#0a5dff",
        cyanline: "#3ed8ff",
        ink: "#101828"
      },
      boxShadow: {
        glow: "0 24px 80px rgba(15, 98, 254, 0.25)",
        card: "0 22px 70px rgba(4, 16, 38, 0.12)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
