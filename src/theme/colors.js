/**
 * Kora Coin colors: the single source of truth.
 * From the UX Pilot design system (designs/uxpilot-export-2026-12-12.pdf, page 16).
 * Used by tailwind.config.js (classes like bg-surface, text-primary) and by
 * code that needs a raw value (icon colors, gradients).
 * Plain JavaScript so Tailwind can read it.
 */

const colors = {
  // Backgrounds
  background: "#111F06", // "ink": app background
  surface: "#163300", // "forest": cards, tab bar
  "surface-raised": "#1F3D0B", // pressed states, icon circles
  border: "rgba(159,232,112,0.14)", // thin card outline

  // Brand
  primary: "#9FE870", // "lime": main buttons, active tab, links
  "on-primary": "#111F06", // text on lime

  // Text
  "text-primary": "#E2F6D5", // "mint"
  "text-muted": "rgba(226,246,213,0.55)",
  "text-faint": "rgba(226,246,213,0.35)",

  // Status
  success: "#10B981",
  warning: "#F59E0B",
  error: "#EF4444",

  // Assets (icons and indicators only)
  cedi: "#F2B33D",
  usdt: "#26A17B",
  btc: "#F7931A",
};

/** Balance card gradient (the only gradient in the app). */
const balanceGradient = ["#4E7A2E", "#1E4209", "#163300"];

module.exports = { colors, balanceGradient };
