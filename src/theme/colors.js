/**
 * Kora Coin colors: the single source of truth, for dark and light mode.
 * Both palettes have the same names. Tailwind classes (bg-card, text-text...)
 * read CSS variables that ThemeProvider switches, so screens never need to
 * know which mode is on. Plain JavaScript so Tailwind can read it.
 */

const dark = {
  // Backgrounds
  background: "#0D0E0A",
  card: "#181A14",
  "card-raised": "#22251C",
  circle: "#1F211B",
  border: "rgba(255,255,255,0.07)",
  "border-strong": "rgba(255,255,255,0.14)",

  // Brand
  lime: "#C8FF2E", // fills: active chip, selected radio
  accent: "#C8FF2E", // lime used as text or icon color (links, positive amounts)
  olive: "#2C3612", // active tab pill, avatar background
  "on-lime": "#0D0E0A",

  // Text
  text: "#F5F6F0",
  "text-secondary": "#9A9D92",
  "text-faint": "#62655C",

  // Status
  success: "#3DDC97",
  warning: "#F5A524",
  "warning-surface": "#2A2119",
  error: "#FF5A5F",
};

const light = {
  background: "#F4F5F0",
  card: "#FFFFFF",
  "card-raised": "#F8F9F4",
  circle: "#F0F2EA",
  border: "rgba(13,14,10,0.07)",
  "border-strong": "rgba(13,14,10,0.13)",

  lime: "#C8FF2E",
  accent: "#4E7A00", // lime is unreadable as text on white, so text uses a deep green
  olive: "#EAF7C2",
  "on-lime": "#0D0E0A",

  text: "#111310",
  "text-secondary": "#5E6259",
  "text-faint": "#9EA198",

  success: "#16865A",
  warning: "#B26B00",
  "warning-surface": "#FFF3DF",
  error: "#D63B3B",
};

/** Same in both modes (icons only). */
const assetColors = {
  cedi: "#E9B23B",
  usdt: "#26A17B",
  btc: "#F7931A",
};

const gradients = {
  dark: {
    /** Soft olive glow at the top of every screen. */
    screenGlow: ["#252E0F", "#121409", "#0D0E0A"],
    /** Glowing primary button: lime edges, dark olive centre. */
    button: ["#A6D62A", "#3A4A12", "#2C3612", "#3A4A12", "#A6D62A"],
  },
  light: {
    screenGlow: ["#E4F3B5", "#F1F4E6", "#F4F5F0"],
    button: ["#B8EE22", "#C8FF2E", "#D2FF55", "#C8FF2E", "#B8EE22"],
  },
};

function hexToChannels(hex) {
  const n = parseInt(hex.replace("#", ""), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

/** CSS variables for NativeWind's vars(). Hex colors become "r g b" so opacity classes (bg-lime/20) work. */
function toCssVars(palette) {
  const out = {};
  for (const [name, value] of Object.entries(palette)) {
    out[`--${name}`] = value.startsWith("#") ? hexToChannels(value) : value;
  }
  return out;
}

module.exports = { dark, light, assetColors, gradients, toCssVars };
