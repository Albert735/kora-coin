import { Text, type TextProps } from "react-native";

import { fonts, type FontWeight } from "@/theme";
import { cn } from "@/utils/cn";

type Variant =
  | "hero" // big uppercase screen word: "MONEY", "ACTIVITY"
  | "amount" // the main amount on a screen: "$250"
  | "amount-md" // amounts on cards
  | "amount-sm" // small condensed amounts
  | "title" // centred screen title: "Enter amount"
  | "heading" // card and section titles
  | "body"
  | "small"
  | "caption"
  | "tiny";

type Tone = "primary" | "secondary" | "faint" | "accent" | "success" | "warning" | "error" | "on-lime";

const variantSize: Record<Variant, string> = {
  hero: "text-hero uppercase",
  amount: "text-amount",
  "amount-md": "text-amount-md",
  "amount-sm": "text-amount-sm",
  title: "text-title",
  heading: "text-heading",
  body: "text-body",
  small: "text-small",
  caption: "text-caption",
  tiny: "text-tiny",
};

const CONDENSED: Partial<Record<Variant, string>> = {
  hero: fonts.hero,
  amount: fonts.number,
  "amount-md": fonts.number,
  "amount-sm": fonts.number,
};

/** Default Inter weight per variant. */
const variantWeight: Partial<Record<Variant, FontWeight>> = {
  title: "semibold",
  heading: "semibold",
  body: "regular",
  small: "regular",
  caption: "medium",
  tiny: "medium",
};

const toneStyles: Record<Tone, string> = {
  primary: "text-text",
  secondary: "text-text-secondary",
  faint: "text-text-faint",
  accent: "text-accent", // lime in dark mode, deep green in light mode
  success: "text-success",
  warning: "text-warning",
  error: "text-error",
  "on-lime": "text-on-lime",
};

type AppTextProps = TextProps & {
  variant?: Variant;
  tone?: Tone;
  /** Overrides the Inter weight. Ignored for hero and amount variants. */
  weight?: FontWeight;
  /** Tabular numbers so amounts line up. */
  numeric?: boolean;
  className?: string;
};

/** All text in the app goes through this, so fonts, sizes and colors stay consistent. */
export function AppText({ variant = "body", tone = "primary", weight, numeric, className, style, ...props }: AppTextProps) {
  const fontFamily = CONDENSED[variant] ?? fonts[weight ?? variantWeight[variant] ?? "regular"];

  return (
    <Text
      className={cn(variantSize[variant], toneStyles[tone], className)}
      style={[{ fontFamily }, numeric ? { fontVariant: ["tabular-nums"] } : null, style]}
      {...props}
    />
  );
}
