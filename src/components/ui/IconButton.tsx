import Ionicons from "@expo/vector-icons/Ionicons";
import type { ComponentProps } from "react";
import { Pressable, View, type PressableProps } from "react-native";

import { useTheme } from "@/theme";
import { cn } from "@/utils/cn";

export type IconName = ComponentProps<typeof Ionicons>["name"];

type IconCircleProps = {
  icon: IconName;
  size?: number;
  /** Icon color. White by default. */
  color?: string;
  className?: string;
};

/** Dark circle holding a white icon. Not pressable: used inside tiles and rows. */
export function IconCircle({ icon, size = 40, color, className }: IconCircleProps) {
  const { colors } = useTheme();
  return (
    <View
      style={{ width: size, height: size, borderRadius: size / 2 }}
      className={cn("items-center justify-center border border-border-strong bg-circle", className)}
    >
      <Ionicons name={icon} size={Math.round(size * 0.45)} color={color ?? colors.text} />
    </View>
  );
}

type IconButtonProps = Omit<PressableProps, "children"> & {
  icon: IconName;
  /** Read out by screen readers, e.g. "Back" or "Notifications". */
  label: string;
  size?: number;
  className?: string;
};

/** Round dark button with a white icon: back, calendar, QR, filters. */
export function IconButton({ icon, label, size = 44, className, ...props }: IconButtonProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={6}
      style={{ width: size, height: size, borderRadius: size / 2 }}
      className={cn("items-center justify-center border border-border-strong bg-card active:bg-card-raised", className)}
      {...props}
    >
      <Ionicons name={icon} size={Math.round(size * 0.45)} color={colors.text} />
    </Pressable>
  );
}
