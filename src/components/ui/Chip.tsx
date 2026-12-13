import { Pressable, type PressableProps } from "react-native";

import { cn } from "@/utils/cn";

import { AppText } from "./AppText";

type ChipProps = Omit<PressableProps, "children"> & {
  label: string;
  selected?: boolean;
  /** Tighter side padding, for rows of equal-width chips. */
  compact?: boolean;
  className?: string;
};

/** Small pill: glass when idle, porcelain-on-black when selected (All · Money in · Money out). */
export function Chip({
  label,
  selected,
  compact,
  className,
  ...props
}: ChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      className={cn(
        "h-9 items-center justify-center rounded-full",
        compact ? "px-2" : "px-4",
        selected ? "bg-inverse" : "bg-card-raised active:opacity-70",
        className,
      )}
      {...props}
    >
      <AppText
        variant="small"
        tone={selected ? "on-inverse" : "secondary"}
        weight={selected ? "medium" : "regular"}
        numberOfLines={1}
      >
        {label}
      </AppText>
    </Pressable>
  );
}
