import { View, type ViewProps } from "react-native";

import { cn } from "@/utils/cn";

type CardProps = ViewProps & {
  /** "sage" (default) is the flat tinted card; "forest" is the dark reversed card. */
  tone?: "sage" | "forest";
  className?: string;
};

/** Flat rounded card, no outline or shadow. */
export function Card({ tone = "sage", className, ...props }: CardProps) {
  return <View className={cn("rounded-card p-5", tone === "forest" ? "bg-forest" : "bg-surface", className)} {...props} />;
}
