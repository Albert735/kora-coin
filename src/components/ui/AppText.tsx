import { Text, type TextProps } from "react-native";

import { fonts, type FontWeight } from "@/theme";
import { cn } from "@/utils/cn";

type Variant = "display" | "title" | "heading" | "body" | "small" | "caption" | "tiny";

type Tone =
  | "ink" // headings, strong labels
  | "body" // paragraphs
  | "muted" // hints, timestamps
  | "forest" // links and highlights on white
  | "lime" // highlights on forest
  | "mint" // text on forest
  | "success"
  | "warning"
  | "error";

const variantSize: Record<Variant, string> = {
  display: "text-display",
  title: "text-title",
  heading: "text-heading",
  body: "text-body",
  small: "text-small",
  caption: "text-caption",
  tiny: "text-tiny",
};

/** Default weight per variant. Display uses the condensed display font instead. */
const variantWeight: Record<Exclude<Variant, "display">, FontWeight> = {
  title: "semibold",
  heading: "semibold",
  body: "regular",
  small: "regular",
  caption: "medium",
  tiny: "semibold",
};

const toneStyles: Record<Tone, string> = {
  ink: "text-ink",
  body: "text-body",
  muted: "text-muted",
  forest: "text-forest",
  lime: "text-primary",
  mint: "text-mint",
  success: "text-success",
  warning: "text-warning",
  error: "text-error",
};

type AppTextProps = TextProps & {
  variant?: Variant;
  tone?: Tone;
  /** Overrides the variant's weight. Ignored for display. */
  weight?: FontWeight;
  /** Tabular numbers so amounts line up. Turn on for money. */
  numeric?: boolean;
  className?: string;
};

/** All text in the app goes through this, so fonts, sizes and colors stay consistent. */
export function AppText({ variant = "body", tone = "ink", weight, numeric, className, style, ...props }: AppTextProps) {
  const fontFamily = variant === "display" ? fonts.display : fonts[weight ?? variantWeight[variant]];

  return (
    <Text
      className={cn(variantSize[variant], toneStyles[tone], className)}
      style={[{ fontFamily }, numeric ? { fontVariant: ["tabular-nums"] } : null, style]}
      {...props}
    />
  );
}
