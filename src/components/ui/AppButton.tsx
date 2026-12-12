import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { ActivityIndicator, Pressable, View, type PressableProps } from "react-native";

import { buttonGlow, colors } from "@/theme";
import { cn } from "@/utils/cn";

import { AppText } from "./AppText";
import type { IconName } from "./IconButton";

type Variant =
  | "primary" // glowing lime-edged pill: the main action
  | "secondary" // dark pill with outline: "Share receipt"
  | "ghost"; // text only

type AppButtonProps = Omit<PressableProps, "children"> & {
  title: string;
  variant?: Variant;
  icon?: IconName;
  loading?: boolean;
  className?: string;
};

/** Pill button. One primary (glowing) button per screen. */
export function AppButton({ title, variant = "primary", icon, loading, disabled, className, ...props }: AppButtonProps) {
  const isDisabled = disabled || loading;

  const content = loading ? (
    <ActivityIndicator color={colors.text} />
  ) : (
    <View className="flex-row items-center gap-2">
      {icon ? <Ionicons name={icon} size={18} color={variant === "ghost" ? colors.lime : colors.text} /> : null}
      <AppText weight="semibold" tone={variant === "ghost" ? "lime" : "primary"} style={{ fontSize: 16, lineHeight: 22 }}>
        {title}
      </AppText>
    </View>
  );

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!isDisabled }}
      disabled={isDisabled}
      className={cn("h-control overflow-hidden rounded-full active:opacity-85", isDisabled && "opacity-40", className)}
      style={
        variant === "primary" && !isDisabled
          ? { shadowColor: colors.lime, shadowOpacity: 0.35, shadowRadius: 16, shadowOffset: { width: 0, height: 4 } }
          : undefined
      }
      {...props}
    >
      {variant === "primary" ? (
        <LinearGradient
          colors={buttonGlow}
          locations={[0, 0.22, 0.5, 0.78, 1]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={{ flex: 1, borderRadius: 999, borderWidth: 1, borderColor: colors.lime, alignItems: "center", justifyContent: "center" }}
        >
          {content}
        </LinearGradient>
      ) : (
        <View
          className={cn(
            "flex-1 items-center justify-center rounded-full",
            variant === "secondary" && "border border-border-strong bg-card",
          )}
        >
          {content}
        </View>
      )}
    </Pressable>
  );
}
