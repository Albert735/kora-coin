import { Text, type TextProps } from "react-native";

import { cn } from "@/utils/cn";

type Variant = "display" | "title" | "heading" | "body" | "small" | "caption" | "tiny";
type Tone = "primary" | "muted" | "faint" | "accent" | "success" | "warning" | "error" | "dark";

/** Sizes and weights from the design system (Display 800, Title 800, Heading 700, Body 500, Caption 500). */
const variantSize: Record<Variant, string> = {
  display: "text-display",
  title: "text-title",
  heading: "text-heading",
  body: "text-body",
  small: "text-small",
  caption: "text-caption",
  tiny: "text-tiny",
};

const variantWeight: Record<Variant, string> = {
  display: "font-extrabold",
  title: "font-extrabold",
  heading: "font-bold",
  body: "font-medium",
  small: "font-medium",
  caption: "font-medium",
  tiny: "font-semibold",
};

/** True when className already sets a weight, so the variant's default weight is skipped. */
const HAS_WEIGHT = /\bfont-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)\b/;

const toneStyles: Record<Tone, string> = {
  primary: "text-text-primary",
  muted: "text-text-muted",
  faint: "text-text-faint",
  accent: "text-primary",
  success: "text-success",
  warning: "text-warning",
  error: "text-error",
  dark: "text-on-primary",
};

type AppTextProps = TextProps & {
  variant?: Variant;
  tone?: Tone;
  /** Tabular numbers so amounts line up. Turn on for money. */
  numeric?: boolean;
  className?: string;
};

/** All text in the app goes through this, so sizes and colors stay consistent. */
export function AppText({ variant = "body", tone = "primary", numeric, className, style, ...props }: AppTextProps) {
  return (
    <Text
      className={cn(
        variantSize[variant],
        !HAS_WEIGHT.test(className ?? "") && variantWeight[variant],
        toneStyles[tone],
        className,
      )}
      style={[numeric ? { fontVariant: ["tabular-nums"] } : null, style]}
      {...props}
    />
  );
}
