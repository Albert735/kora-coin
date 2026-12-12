import { ActivityIndicator, Pressable, type PressableProps } from "react-native";

import { colors } from "@/theme";
import { cn } from "@/utils/cn";

import { AppText } from "./AppText";

type Variant = "primary" | "secondary" | "ghost";

const containerStyles: Record<Variant, string> = {
  primary: "bg-primary",
  secondary: "border-2 border-primary bg-transparent",
  ghost: "bg-transparent",
};

type AppButtonProps = Omit<PressableProps, "children"> & {
  title: string;
  variant?: Variant;
  loading?: boolean;
  className?: string;
};

/** Pill-shaped button from the design system. One primary button per screen. */
export function AppButton({ title, variant = "primary", loading, disabled, className, ...props }: AppButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!isDisabled }}
      disabled={isDisabled}
      className={cn(
        "h-control flex-row items-center justify-center rounded-full px-6 active:opacity-80",
        isDisabled ? "bg-surface-raised" : containerStyles[variant],
        className,
      )}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={variant === "primary" ? colors["on-primary"] : colors.primary} />
      ) : (
        <AppText
          variant="body"
          tone={isDisabled ? "faint" : variant === "primary" ? "dark" : "accent"}
          className="font-bold"
        >
          {title}
        </AppText>
      )}
    </Pressable>
  );
}
