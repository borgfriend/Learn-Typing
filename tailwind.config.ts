import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      keyframes: {
        blink: {
          "0%": { backgroundColor: "rgb(255, 255, 0)" },
          "100%": { backgroundColor: "transparent" },
        },
      },
      animation: {
        blink: "blink 8s infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
