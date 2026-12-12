const { colors } = require("./src/theme/colors");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      // Colors live in src/theme/colors.js: bg-background, bg-card, bg-lime, text-text-secondary, border-border...
      colors,
      borderRadius: {
        tile: "22px",
        card: "26px",
      },
      spacing: {
        screen: "20px",
        control: "54px",
      },
      // Size / line height. Fonts are set by <AppText>.
      fontSize: {
        hero: ["60px", { lineHeight: "60px" }],
        amount: ["64px", { lineHeight: "68px" }],
        "amount-md": ["40px", { lineHeight: "44px" }],
        "amount-sm": ["26px", { lineHeight: "30px" }],
        title: ["17px", { lineHeight: "22px" }],
        heading: ["18px", { lineHeight: "24px" }],
        body: ["15px", { lineHeight: "21px" }],
        small: ["13px", { lineHeight: "18px" }],
        caption: ["12px", { lineHeight: "16px" }],
        tiny: ["11px", { lineHeight: "14px" }],
      },
    },
  },
  plugins: [],
};
