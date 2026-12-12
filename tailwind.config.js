/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      // Kora Coin brand colors (dark theme). Expand as screens get built.
      colors: {
        bg: "#0B0D12",
        surface: "#151821",
        accent: "#8B78FF",
        cyan: "#22D3EE",
        muted: "#A1A8B7",
      },
    },
  },
  plugins: [],
};
