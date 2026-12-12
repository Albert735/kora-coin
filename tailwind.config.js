const { colors } = require("./src/theme/colors");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      // Colors live in src/theme/colors.js. Use them as bg-surface, text-text-secondary, etc.
      colors,
      borderRadius: {
        card: "20px",
        button: "16px",
        input: "14px",
      },
      spacing: {
        screen: "20px",
        control: "56px",
      },
      fontSize: {
        balance: ["40px", { lineHeight: "48px" }],
        title: ["32px", { lineHeight: "38px" }],
        heading: ["20px", { lineHeight: "26px" }],
        body: ["16px", { lineHeight: "22px" }],
        small: ["14px", { lineHeight: "19px" }],
        caption: ["12px", { lineHeight: "16px" }],
      },
    },
  },
  plugins: [],
};
