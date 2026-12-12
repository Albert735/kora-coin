import { ActivityIndicator, Pressable, type PressableProps } from "react-native";

import { cn } from "@/utils/cn";

import { AppText } from "./AppText";

type Variant = "primary" | "secondary" | "ghost";

const containerStyles: Record<Variant, string> = {
  primary: "bg-accent",
  secondary: "bg-surface-raised",
  ghost: "bg-transparent",
};

const labelStyles: Record<Variant, string> = {
  primary: "text-white",
  secondary: "text-text-primary",
  ghost: "text-accent",
};

type AppButtonProps = Omit<PressableProps, "children"> & {
  title: string;
  variant?: Variant;
  loading?: boolean;
  className?: string;
};

/** The main button. One primary button per screen. */
export function AppButton({ title, variant = "primary", loading, disabled, className, ...props }: AppButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      className={cn(
        "h-control flex-row items-center justify-center rounded-button px-5 active:opacity-80",
        containerStyles[variant],
        isDisabled && "opacity-50",
        className,
      )}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <AppText className={cn("font-semibold", labelStyles[variant])}>{title}</AppText>
      )}
    </Pressable>
  );
}
