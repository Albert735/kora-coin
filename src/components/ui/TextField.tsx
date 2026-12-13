import Ionicons from "@expo/vector-icons/Ionicons";
import { useState, type ReactNode } from "react";
import { TextInput, View, type TextInputProps } from "react-native";

import { fonts, useTheme } from "@/theme";
import { cn } from "@/utils/cn";

import { Shake } from "../motion/Shake";
import { AppText } from "./AppText";
import type { IconName } from "./IconButton";

type TextFieldProps = TextInputProps & {
  label?: string;
  /** Icon at the start of the field, e.g. "search". */
  icon?: IconName;
  /** Anything else at the start of the field, e.g. a "+233" country chip. */
  leading?: ReactNode;
  /** Shown in red under the field, and turns the outline red. */
  error?: string;
  /** Grey helper text under the field when there's no error. */
  hint?: string;
  className?: string;
};

/** Pill input. Orange outline when focused; red with a message on error, and a little shake. */
export function TextField({
  label,
  icon,
  leading,
  error,
  hint,
  className,
  onFocus,
  onBlur,
  style,
  ...props
}: TextFieldProps) {
  const { colors } = useTheme();
  const [focused, setFocused] = useState(false);

  return (
    <View className={className}>
      {label ? (
        <AppText variant="small" tone="secondary" className="mb-2">
          {label}
        </AppText>
      ) : null}
      <Shake trigger={error}>
        <View
          className={cn(
            "h-control flex-row items-center gap-3 rounded-full border bg-card px-5",
            error
              ? "border-error"
              : focused
                ? "border-signal"
                : "border-border-strong",
          )}
        >
          {icon ? (
            <Ionicons name={icon} size={18} color={colors["text-secondary"]} />
          ) : null}
          {leading}
          <TextInput
            placeholderTextColor={colors["text-faint"]}
            selectionColor={colors.accent}
            onFocus={(e) => {
              setFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              onBlur?.(e);
            }}
            className="h-full min-w-0 flex-1 text-body text-text"
            // outlineStyle: hides the browser focus ring in the web preview (the pill border shows focus instead).
            style={[
              { fontFamily: fonts.regular, outlineStyle: "none" } as object,
              style,
            ]}
            {...props}
          />
        </View>
      </Shake>
      {error ? (
        <AppText variant="caption" tone="error" className="ml-5 mt-1.5">
          {error}
        </AppText>
      ) : hint ? (
        <AppText variant="caption" tone="secondary" className="ml-5 mt-1.5">
          {hint}
        </AppText>
      ) : null}
    </View>
  );
}
