import Ionicons from "@expo/vector-icons/Ionicons";
import type { ComponentProps } from "react";
import { Pressable, type PressableProps } from "react-native";

import { colors } from "@/theme";
import { cn } from "@/utils/cn";

export type IconName = ComponentProps<typeof Ionicons>["name"];

type IconButtonProps = Omit<PressableProps, "children"> & {
  icon: IconName;
  /** Read out by screen readers, e.g. "Notifications". */
  label: string;
  size?: number;
  /** "sage" (default): forest icon on a pale disc. "lime": forest icon on lime. */
  tone?: "sage" | "lime";
  className?: string;
};

/** Round icon disc: a single dark symbol on a pale circle. */
export function IconButton({ icon, label, size = 48, tone = "sage", className, ...props }: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      style={{ width: size, height: size, borderRadius: size / 2 }}
      className={cn(
        "items-center justify-center",
        tone === "lime" ? "bg-primary active:bg-primary-pressed" : "bg-surface active:bg-surface-pressed",
        className,
      )}
      {...props}
    >
      <Ionicons name={icon} size={Math.round(size * 0.42)} color={colors.forest} />
    </Pressable>
  );
}
