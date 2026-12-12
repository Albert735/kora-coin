/**
 * Kora Coin colors: the single source of truth.
 * Dark style: near-black canvas with a soft olive glow, dark cards,
 * electric lime for actions and positive numbers.
 * Used by tailwind.config.js (classes like bg-card, text-lime) and by
 * code that needs a raw value (icon colors, gradients).
 * Plain JavaScript so Tailwind can read it.
 */

const colors = {
  // Backgrounds
  background: "#0D0E0A", // app canvas
  card: "#181A14", // cards, list groups, tab bar
  "card-raised": "#22251C", // tiles, chips, pressed states
  circle: "#1F211B", // icon circles
  border: "rgba(255,255,255,0.07)", // thin card outline
  "border-strong": "rgba(255,255,255,0.14)",

  // Brand
  lime: "#C8FF2E", // main accent: active chip, links, positive amounts, selection
  "lime-deep": "#8DB51C", // edges of the glowing button
  olive: "#2C3612", // centre of the glowing button, active tab pill
  "on-lime": "#0D0E0A", // text on lime

  // Text
  text: "#F5F6F0", // headings and main text
  "text-secondary": "#9A9D92", // subtitles, labels
  "text-faint": "#62655C", // placeholders, inactive

  // Status
  success: "#3DDC97", // "Completed"
  warning: "#F5A524", // "Pending", warning icon
  "warning-surface": "#2A2119", // brown notice box
  error: "#FF5A5F",

  // Assets (icons only)
  cedi: "#E9B23B",
  usdt: "#26A17B",
  btc: "#F7931A",
};

/** Soft olive glow at the top of every screen. */
const screenGlow = ["#252E0F", "#121409", "#0D0E0A"];

/** Glowing primary button: lime edges, dark olive centre. */
const buttonGlow = ["#A6D62A", "#3A4A12", "#2C3612", "#3A4A12", "#A6D62A"];

/** Highlight gradient for the active chart bar and progress bars. */
const highlightGradient = ["#C8FF2E", "#E58BFF"];

module.exports = { colors, screenGlow, buttonGlow, highlightGradient };
