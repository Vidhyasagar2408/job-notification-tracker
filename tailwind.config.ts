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
        background: "#F7F6F3",
        "text-primary": "#111111",
        accent: "#8B0000",
        success: "#5a6d5a",
        warning: "#8a7a4a",
        "status-blue": "#2563eb",
        "status-red": "#b91c1c",
      },
      spacing: {
        "2": "8px",
        "4": "16px",
        "6": "24px",
        "10": "40px",
        "16": "64px",
      },
      borderRadius: {
        DEFAULT: "4px",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "body-sm": ["16px", { lineHeight: "1.6" }],
        "body": ["17px", { lineHeight: "1.7" }],
        "body-lg": ["18px", { lineHeight: "1.8" }],
        "heading-sm": ["24px", { lineHeight: "1.4", letterSpacing: "-0.01em" }],
        "heading": ["32px", { lineHeight: "1.3", letterSpacing: "-0.02em" }],
        "heading-lg": ["40px", { lineHeight: "1.2", letterSpacing: "-0.02em" }],
      },
      maxWidth: {
        "text": "720px",
      },
      transitionDuration: {
        DEFAULT: "175ms",
      },
      transitionTimingFunction: {
        DEFAULT: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
