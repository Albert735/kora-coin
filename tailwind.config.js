const { dark, assetColors } = require("./src/theme/colors");

/**
 * Every theme color reads a CSS variable set by ThemeProvider, so the same
 * class (bg-card, text-text) is right in both light and dark mode.
 */
const themeColors = {};
for (const [name, value] of Object.entries(dark)) {
  themeColors[name] = value.startsWith("#") ? `rgb(var(--${name}) / <alpha-value>)` : `var(--${name})`;
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: { ...themeColors, ...assetColors },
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
