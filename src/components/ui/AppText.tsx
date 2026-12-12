import { Text, type TextProps } from "react-native";

import { fonts, type FontWeight } from "@/theme";
import { cn } from "@/utils/cn";

type Variant =
  | "hero" // big light screen word: "Activity", "Money"
  | "amount" // the main amount on a screen: "25.50"
  | "amount-md" // amounts on cards
  | "amount-sm" // small amounts
  | "title" // centred screen title: "Enter amount"
  | "heading" // card and section titles
  | "body"
  | "small"
  | "caption"
  | "tiny";

type Tone =
  | "primary"
  | "secondary"
  | "faint"
  | "accent" // signal orange: links, money arriving
  | "success"
  | "warning"
  | "error"
  | "on-signal" // text on the orange button
  | "on-inverse"; // text on a selected (porcelain) chip

const variantSize: Record<Variant, string> = {
  hero: "text-hero",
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

/** Default weight per variant: large type is Light, ordinary text Regular. */
const variantWeight: Record<Variant, FontWeight> = {
  hero: "light",
  amount: "light",
  "amount-md": "light",
  "amount-sm": "light",
  title: "medium",
  heading: "regular",
  body: "regular",
  small: "regular",
  caption: "regular",
  tiny: "medium",
};

const toneStyles: Record<Tone, string> = {
  primary: "text-text",
  secondary: "text-text-secondary",
  faint: "text-text-faint",
  accent: "text-accent",
  success: "text-success",
  warning: "text-warning",
  error: "text-error",
  "on-signal": "text-on-signal",
  "on-inverse": "text-on-inverse",
};

type AppTextProps = TextProps & {
  variant?: Variant;
  tone?: Tone;
  /** Overrides the variant's weight. */
  weight?: FontWeight;
  /** Tabular numbers so amounts line up. */
  numeric?: boolean;
  className?: string;
};

/** All text in the app goes through this, so fonts, sizes and colors stay consistent. */
export function AppText({ variant = "body", tone = "primary", weight, numeric, className, style, ...props }: AppTextProps) {
  const fontFamily = fonts[weight ?? variantWeight[variant]];

  return (
    <Text
      className={cn(variantSize[variant], toneStyles[tone], className)}
      style={[{ fontFamily }, numeric ? { fontVariant: ["tabular-nums"] } : null, style]}
      {...props}
    />
  );
}
