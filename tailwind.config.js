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
        tile: "16px",
        card: "20px",
      },
      spacing: {
        screen: "20px",
        control: "54px",
      },
      // Size / line height / tracking. Ordinary text tightens to -0.02em; fonts are set by <AppText>.
      fontSize: {
        hero: ["44px", { lineHeight: "50px", letterSpacing: "-0.9px" }],
        amount: ["60px", { lineHeight: "68px", letterSpacing: "-1.8px" }],
        "amount-md": ["40px", { lineHeight: "46px", letterSpacing: "-1px" }],
        "amount-sm": ["24px", { lineHeight: "29px", letterSpacing: "-0.5px" }],
        title: ["17px", { lineHeight: "22px", letterSpacing: "-0.3px" }],
        heading: ["19px", { lineHeight: "24px", letterSpacing: "-0.4px" }],
        body: ["15px", { lineHeight: "20px", letterSpacing: "-0.3px" }],
        small: ["13px", { lineHeight: "17px", letterSpacing: "-0.2px" }],
        caption: ["12px", { lineHeight: "15px", letterSpacing: "-0.1px" }],
        tiny: ["11px", { lineHeight: "14px" }],
      },
    },
  },
  plugins: [],
};
