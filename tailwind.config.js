const { colors } = require("./src/theme/colors");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      // Colors live in src/theme/colors.js: bg-surface, text-text-muted, border-border, bg-primary...
      colors,
      borderRadius: {
        small: "16px",
        card: "24px",
        large: "28px",
      },
      spacing: {
        screen: "20px",
        control: "56px",
      },
      // Type scale from the design system: size / line height (weights set per variant).
      fontSize: {
        display: ["44px", { lineHeight: "52px" }],
        title: ["30px", { lineHeight: "36px" }],
        heading: ["18px", { lineHeight: "24px" }],
        body: ["16px", { lineHeight: "22px" }],
        small: ["14px", { lineHeight: "19px" }],
        caption: ["12px", { lineHeight: "16px" }],
        tiny: ["11px", { lineHeight: "14px" }],
      },
    },
  },
  plugins: [],
};
