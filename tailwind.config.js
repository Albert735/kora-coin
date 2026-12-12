const { colors } = require("./src/theme/colors");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      // Colors live in src/theme/colors.js: bg-surface, bg-forest, text-ink, text-body, border-border...
      colors,
      borderRadius: {
        input: "16px",
        card: "28px",
        panel: "36px",
      },
      spacing: {
        screen: "20px",
        control: "52px",
      },
      // Size / line height. Fonts and weights are set by <AppText>.
      fontSize: {
        display: ["56px", { lineHeight: "50px" }],
        title: ["30px", { lineHeight: "36px", letterSpacing: "-0.9px" }],
        heading: ["20px", { lineHeight: "26px", letterSpacing: "-0.3px" }],
        body: ["16px", { lineHeight: "24px" }],
        small: ["14px", { lineHeight: "20px" }],
        caption: ["12px", { lineHeight: "16px" }],
        tiny: ["11px", { lineHeight: "14px" }],
      },
    },
  },
  plugins: [],
};
