import Ionicons from "@expo/vector-icons/Ionicons";
import { ActivityIndicator, Pressable, View, type PressableProps } from "react-native";

import { useTheme } from "@/theme";
import { cn } from "@/utils/cn";

import { AppText } from "./AppText";
import type { IconName } from "./IconButton";

type Variant =
  | "primary" // solid lime pill with dark text: the main action
  | "secondary" // dark pill with outline: "Share receipt"
  | "ghost"; // text only

type AppButtonProps = Omit<PressableProps, "children"> & {
  title: string;
  variant?: Variant;
  icon?: IconName;
  loading?: boolean;
  className?: string;
};

const containerStyles: Record<Variant, string> = {
  primary: "bg-lime active:opacity-85",
  secondary: "border border-border-strong bg-card active:bg-card-raised",
  ghost: "bg-transparent active:opacity-70",
};

/** Pill button. One primary (lime) button per screen. */
export function AppButton({ title, variant = "primary", icon, loading, disabled, className, ...props }: AppButtonProps) {
  const { colors } = useTheme();
  const isDisabled = disabled || loading;

  const labelTone = variant === "primary" ? "on-lime" : variant === "ghost" ? "accent" : "primary";
  const iconColor = variant === "primary" ? colors["on-lime"] : variant === "ghost" ? colors.accent : colors.text;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!isDisabled }}
      disabled={isDisabled}
      className={cn(
        "h-control items-center justify-center rounded-full px-6",
        containerStyles[variant],
        isDisabled && "opacity-40",
        className,
      )}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={iconColor} />
      ) : (
        <View className="flex-row items-center gap-2">
          {icon ? <Ionicons name={icon} size={18} color={iconColor} /> : null}
          <AppText weight="semibold" tone={labelTone} style={{ fontSize: 16, lineHeight: 22 }}>
            {title}
          </AppText>
        </View>
      )}
    </Pressable>
  );
}
