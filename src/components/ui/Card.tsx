import { View, type ViewProps } from "react-native";

import { cn } from "@/utils/cn";

type CardProps = ViewProps & { className?: string };

/** Dark rounded card with a thin outline. Groups related content. */
export function Card({ className, ...props }: CardProps) {
  return <View className={cn("rounded-card border border-border bg-card p-4", className)} {...props} />;
}
