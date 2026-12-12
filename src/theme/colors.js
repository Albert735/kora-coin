/**
 * Kora Coin colors: the single source of truth, for dark and light mode.
 * Style: objects emerging from darkness. Black stages, off-black surfaces,
 * porcelain light mode, and one signal orange used sparingly (main button,
 * links, small markers, money arriving).
 * Both palettes have the same names. Tailwind classes (bg-card, text-text...)
 * read CSS variables that ThemeProvider switches. Plain JavaScript so Tailwind can read it.
 */

const dark = {
  // Backgrounds
  background: "#000000", // stage black
  card: "#0F1012", // off-black surfaces
  "card-raised": "#1A1A1A", // pills, chips, pressed states
  circle: "#161618", // icon circles
  border: "rgba(255,255,255,0.08)", // hairlines
  "border-strong": "rgba(255,255,255,0.18)",

  // Signal
  signal: "#FF5102", // fills: main button, PIN dots, small markers
  accent: "#FF5102", // orange used as text or icon color (links, money arriving)
  "signal-soft": "rgba(255,81,2,0.14)", // faint orange wash: selected rows
  "on-signal": "#FFFFFF", // text on orange
  inverse: "#F2F2F4", // selected chip / tab background (porcelain on black)
  "on-inverse": "#0F1012",

  // Text
  text: "#F2F2F4", // porcelain
  "text-secondary": "#8A8A8C",
  "text-faint": "#5A5A5C",

  // Status
  success: "#30C77B",
  warning: "#F5A524",
  "warning-surface": "#1C1610",
  error: "#FF453A",
};

const light = {
  background: "#F2F2F4", // porcelain
  card: "#FFFFFF",
  "card-raised": "#E9E9EC",
  circle: "#EDEDF0",
  border: "rgba(15,16,18,0.08)",
  "border-strong": "rgba(15,16,18,0.16)",

  signal: "#FF5102",
  accent: "#E04500", // slightly deeper orange so text stays readable on white
  "signal-soft": "rgba(255,81,2,0.08)",
  "on-signal": "#FFFFFF",
  inverse: "#0F1012",
  "on-inverse": "#F2F2F4",

  text: "#0F1012",
  "text-secondary": "#6B6B6A",
  "text-faint": "#A3A3A6",

  success: "#1E9E5E",
  warning: "#B26B00",
  "warning-surface": "#FFF4E5",
  error: "#D93025",
};

/** Same in both modes (icons only). */
const assetColors = {
  cedi: "#E9B23B",
  usdt: "#26A17B",
  btc: "#F7931A",
};

/**
 * The only gradient in the app: the balance card. Same in light and dark mode,
 * text on it is always white. Two looks are kept; BALANCE_CARD_STYLE picks one.
 * Each look is four layers: a diagonal base, then three soft overlays.
 */
const balanceGradients = {
  /** Graphite: dark charcoal with a soft silver light rising from the bottom-right. */
  graphite: {
    base: ["#232325", "#101011", "#0A0A0B"],
    warm: ["rgba(255,255,255,0.07)", "rgba(255,255,255,0)"], // faint lift top-left
    deep: ["rgba(175,175,184,0.6)", "rgba(175,175,184,0)"], // silver glow, bottom-right corner only
    light: ["rgba(255,255,255,0.03)", "rgba(255,255,255,0)"],
    /** How far each overlay reaches along its diagonal before fading out (0 to 1). */
    deepReach: 0.42,
    warmReach: 0.5,
    warmFromBottom: false,
    /** Base runs top-left → bottom-right (false) or bottom-left → top-right (true). */
    baseFromBottom: false,
  },
  /** Mesh: warm copper bottom-left, misty grey middle, steel blue top-right. */
  mesh: {
    base: ["#C07A3E", "#8D8D8C", "#417C9F"],
    warm: ["rgba(196,118,58,0.65)", "rgba(196,118,58,0)"],
    deep: ["rgba(38,74,102,0.6)", "rgba(38,74,102,0)"],
    light: ["rgba(255,255,255,0.22)", "rgba(255,255,255,0)"],
    deepReach: 0.7,
    warmReach: 0.6,
    warmFromBottom: true,
    baseFromBottom: true,
  },
};

/** Which balance card look the app uses: "graphite" or "mesh". */
const BALANCE_CARD_STYLE = "graphite";

const balanceGradient = {
  ...balanceGradients[BALANCE_CARD_STYLE],
  /** Text colors on the card. */
  text: "#FFFFFF",
  textMuted: "rgba(255,255,255,0.72)",
  line: "rgba(255,255,255,0.28)",
};

function hexToChannels(hex) {
  const n = parseInt(hex.replace("#", ""), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

/** CSS variables for NativeWind's vars(). Hex colors become "r g b" so opacity classes (bg-signal/20) work. */
function toCssVars(palette) {
  const out = {};
  for (const [name, value] of Object.entries(palette)) {
    out[`--${name}`] = value.startsWith("#") ? hexToChannels(value) : value;
  }
  return out;
}

module.exports = { dark, light, assetColors, balanceGradient, toCssVars };
