import { View } from "react-native";

import { cn } from "@/utils/cn";

type TicketDividerProps = {
  className?: string;
  /** Color of the dashed line, for cards with a colored background (e.g. the balance card). */
  lineColor?: string;
};

/**
 * Dashed line with a half-circle notch cut into each side, so a Card reads as a
 * ticket or receipt. Put it inside a Card with p-4 (the notches sit on the card edge).
 */
export function TicketDivider({ className, lineColor }: TicketDividerProps) {
  return (
    <View className={cn("-mx-4 my-4 flex-row items-center", className)}>
      <View className="-ml-2.5 h-5 w-5 rounded-full border border-border bg-background" />
      <View
        className="mx-2 flex-1 border-t border-dashed border-border-strong"
        style={lineColor ? { borderColor: lineColor } : undefined}
      />
      <View className="-mr-2.5 h-5 w-5 rounded-full border border-border bg-background" />
    </View>
  );
}
