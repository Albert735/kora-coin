/**
 * Kora Coin colors: the single source of truth.
 * Light style: white canvas, pale sage surfaces, forest ink, lime actions.
 * Used by tailwind.config.js (classes like bg-surface, text-ink) and by
 * code that needs a raw value (icon colors).
 * Plain JavaScript so Tailwind can read it.
 */

const colors = {
  // Backgrounds
  background: "#FFFFFF", // app canvas
  surface: "#ECEFEB", // pale sage: cards, icon discs, list groups
  "surface-pressed": "#DFE4DD", // sage when pressed
  forest: "#163300", // dark cards (balance card), reversed buttons
  border: "#E2E2E2", // hairline dividers on white
  "border-strong": "#868685", // input outlines

  // Brand
  primary: "#9FE870", // lime: main buttons, highlights on forest
  "primary-pressed": "#65CF21",
  "on-primary": "#163300", // text on lime
  mint: "#E2F6D5", // soft lime tint: selected chips, avatar backgrounds

  // Text
  ink: "#0E0F0C", // headings and strong labels
  body: "#454745", // paragraphs and secondary text
  muted: "#868685", // hints, inactive tabs, timestamps

  // Status (tuned to stay readable on white)
  success: "#2E7D32",
  warning: "#B26A00",
  error: "#C62828",

  // Assets (icons and indicators only)
  cedi: "#E0A526",
  usdt: "#26A17B",
  btc: "#F7931A",
};

module.exports = { colors };
