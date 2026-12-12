export type Palette = {
  background: string;
  card: string;
  "card-raised": string;
  circle: string;
  border: string;
  "border-strong": string;
  signal: string;
  accent: string;
  "signal-soft": string;
  "on-signal": string;
  inverse: string;
  "on-inverse": string;
  text: string;
  "text-secondary": string;
  "text-faint": string;
  success: string;
  warning: string;
  "warning-surface": string;
  error: string;
};

export type Gradients = {
  balanceBase: [string, string, string];
  balanceGlow: [string, string, string];
  balanceSheen: [string, string];
};

export declare const dark: Palette;
export declare const light: Palette;
export declare const assetColors: { cedi: string; usdt: string; btc: string };
export declare const gradients: { dark: Gradients; light: Gradients };
export declare function toCssVars(palette: Palette): Record<string, string>;
