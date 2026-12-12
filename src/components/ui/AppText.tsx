import { Text, type TextProps } from "react-native";

import { cn } from "@/utils/cn";

type Variant = "balance" | "title" | "heading" | "body" | "small" | "caption";

const variantStyles: Record<Variant, string> = {
  balance: "text-balance font-semibold text-text-primary",
  title: "text-title font-bold text-text-primary",
  heading: "text-heading font-semibold text-text-primary",
  body: "text-body text-text-primary",
  small: "text-small text-text-secondary",
  caption: "text-caption text-text-tertiary",
};

type AppTextProps = TextProps & {
  variant?: Variant;
  className?: string;
};

/** All text in the app goes through this, so font sizes stay consistent. */
export function AppText({ variant = "body", className, ...props }: AppTextProps) {
  return <Text className={cn(variantStyles[variant], className)} {...props} />;
}
