/**
 * Kora Coin colors: the single source of truth.
 * Used by tailwind.config.js (for classes like bg-surface) and by code
 * that needs a raw color value (icons, charts, gradients).
 * Plain JavaScript so Tailwind can read it.
 */

const colors = {
  // Backgrounds (dark theme)
  background: "#0B0D12",
  surface: "#151821",
  "surface-raised": "#1C202B",
  "surface-elevated": "#242936",

  // Text
  "text-primary": "#FFFFFF",
  "text-secondary": "#A1A8B7",
  "text-tertiary": "#70798A",

  // Lines
  separator: "rgba(255,255,255,0.08)",

  // Brand
  accent: "#8B78FF",
  cyan: "#22D3EE",

  // Status
  success: "#34C759",
  error: "#FF453A",
  warning: "#F5B544",

  // Assets (icons, indicators and charts only)
  cedi: "#D9A441",
  usdt: "#26A17B",
  btc: "#F7931A",
};

/** Light theme values, for Home, Markets and Enter Amount. */
const lightColors = {
  background: "#F5F5F7",
  surface: "#FFFFFF",
  "text-primary": "#17171A",
  "text-secondary": "#777780",
  accent: "#6955E8",
};

/** Brand gradient: only for the logo, the Scan tab button and chart lines. */
const brandGradient = ["#8B78FF", "#22D3EE"];

module.exports = { colors, lightColors, brandGradient };
