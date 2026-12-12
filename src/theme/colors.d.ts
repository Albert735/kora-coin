export type Palette = {
  background: string;
  card: string;
  "card-raised": string;
  circle: string;
  border: string;
  "border-strong": string;
  lime: string;
  accent: string;
  olive: string;
  "on-lime": string;
  text: string;
  "text-secondary": string;
  "text-faint": string;
  success: string;
  warning: string;
  "warning-surface": string;
  error: string;
};

export type Gradients = {
  screenGlow: [string, string, string];
  button: [string, string, string, string, string];
};

export declare const dark: Palette;
export declare const light: Palette;
export declare const assetColors: { cedi: string; usdt: string; btc: string };
export declare const gradients: { dark: Gradients; light: Gradients };
export declare function toCssVars(palette: Palette): Record<string, string>;
