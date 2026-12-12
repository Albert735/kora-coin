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
  className?: string;
};

/** Round outlined button with a lime icon (bell, quick actions). */
export function IconButton({ icon, label, size = 44, className, ...props }: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      style={{ width: size, height: size, borderRadius: size / 2 }}
      className={cn("items-center justify-center border border-border bg-surface active:bg-surface-raised", className)}
      {...props}
    >
      <Ionicons name={icon} size={size * 0.42} color={colors.primary} />
    </Pressable>
  );
}
