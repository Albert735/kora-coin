import { Pressable, type PressableProps } from "react-native";

import { cn } from "@/utils/cn";

import { AppText } from "./AppText";

type ChipProps = Omit<PressableProps, "children"> & {
  label: string;
  selected?: boolean;
  className?: string;
};

/** Filter pill: lime when selected, dark otherwise (All · Money in · Money out). */
export function Chip({ label, selected, className, ...props }: ChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      className={cn(
        "h-9 items-center justify-center rounded-full px-4",
        selected ? "bg-lime" : "border border-border-strong bg-card-raised active:bg-card",
        className,
      )}
      {...props}
    >
      <AppText variant="small" weight={selected ? "semibold" : "medium"} tone={selected ? "on-lime" : "secondary"}>
        {label}
      </AppText>
    </Pressable>
  );
}
