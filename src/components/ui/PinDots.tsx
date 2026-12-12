import { View } from "react-native";

import { cn } from "@/utils/cn";

type PinDotsProps = {
  /** How many digits have been typed. */
  filled: number;
  length?: number;
  hasError?: boolean;
  className?: string;
};

/** Row of dots for PIN entry: filled dots turn orange, red on error. The PIN itself is never shown. */
export function PinDots({ filled, length = 4, hasError, className }: PinDotsProps) {
  return (
    <View className={cn("flex-row justify-center gap-5", className)} accessibilityLabel={`${filled} of ${length} digits entered`}>
      {Array.from({ length }, (_, i) => (
        <View
          key={i}
          className={cn(
            "h-4 w-4 rounded-full border",
            hasError ? "border-error bg-error" : i < filled ? "border-signal bg-signal" : "border-border-strong bg-transparent",
          )}
        />
      ))}
    </View>
  );
}
