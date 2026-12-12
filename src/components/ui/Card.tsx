import { View, type ViewProps } from "react-native";

import { cn } from "@/utils/cn";

type CardProps = ViewProps & { className?: string };

/** A solid rounded surface. Use it to group related content. */
export function Card({ className, ...props }: CardProps) {
  return <View className={cn("rounded-card bg-surface p-4", className)} {...props} />;
}
