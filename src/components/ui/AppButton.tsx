import Ionicons from "@expo/vector-icons/Ionicons";
import { ActivityIndicator, Pressable, View, type PressableProps } from "react-native";

import { useTheme } from "@/theme";
import { cn } from "@/utils/cn";

import { AppText } from "./AppText";
import type { IconName } from "./IconButton";

type Variant =
  | "primary" // solid signal-orange pill: the main action
  | "secondary" // quiet glass pill with a hairline: "Share receipt"
  | "ghost"; // text only

type AppButtonProps = Omit<PressableProps, "children"> & {
  title: string;
  variant?: Variant;
  icon?: IconName;
  loading?: boolean;
  className?: string;
};

const containerStyles: Record<Variant, string> = {
  primary: "bg-signal active:opacity-85",
  secondary: "border border-border-strong bg-card-raised active:opacity-75",
  ghost: "bg-transparent active:opacity-60",
};

/** Pill button. One primary (orange) button per screen. */
export function AppButton({ title, variant = "primary", icon, loading, disabled, className, ...props }: AppButtonProps) {
  const { colors } = useTheme();
  const isDisabled = disabled || loading;

  const labelTone = variant === "primary" ? "on-signal" : variant === "ghost" ? "accent" : "primary";
  const iconColor = variant === "primary" ? colors["on-signal"] : variant === "ghost" ? colors.accent : colors.text;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!isDisabled }}
      disabled={isDisabled}
      className={cn(
        "h-control items-center justify-center rounded-full px-6",
        containerStyles[variant],
        isDisabled && "opacity-35",
        className,
      )}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={iconColor} />
      ) : (
        <View className="flex-row items-center gap-2">
          {icon ? <Ionicons name={icon} size={17} color={iconColor} /> : null}
          <AppText weight="medium" tone={labelTone} style={{ fontSize: 16, lineHeight: 20, letterSpacing: -0.3 }}>
            {title}
          </AppText>
        </View>
      )}
    </Pressable>
  );
}
