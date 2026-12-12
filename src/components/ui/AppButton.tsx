import { ActivityIndicator, Pressable, type PressableProps } from "react-native";

import { colors } from "@/theme";
import { cn } from "@/utils/cn";

import { AppText } from "./AppText";

type Variant =
  | "primary" // lime with forest text: the main action on white
  | "reversed" // forest with lime text: the main action on lime
  | "outline" // forest outline: secondary action
  | "ghost"; // text only

const containerStyles: Record<Variant, string> = {
  primary: "bg-primary active:bg-primary-pressed",
  reversed: "bg-forest active:bg-ink",
  outline: "border border-forest bg-transparent active:bg-primary-pressed active:border-primary-pressed",
  ghost: "bg-transparent active:bg-surface",
};

const labelTone = { primary: "forest", reversed: "lime", outline: "forest", ghost: "forest" } as const;

type AppButtonProps = Omit<PressableProps, "children"> & {
  title: string;
  variant?: Variant;
  loading?: boolean;
  className?: string;
};

/** Pill-shaped button. One primary button per screen; pair it with outline or ghost, never two filled. */
export function AppButton({ title, variant = "primary", loading, disabled, className, ...props }: AppButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!isDisabled }}
      disabled={isDisabled}
      className={cn(
        "h-control flex-row items-center justify-center rounded-full px-6",
        isDisabled ? "bg-surface" : containerStyles[variant],
        className,
      )}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={variant === "reversed" ? colors.primary : colors.forest} />
      ) : (
        <AppText weight="semibold" tone={isDisabled ? "muted" : labelTone[variant]}>
          {title}
        </AppText>
      )}
    </Pressable>
  );
}
