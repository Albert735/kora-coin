import { useState } from "react";
import { TextInput, View, type TextInputProps } from "react-native";

import { colors } from "@/theme";
import { cn } from "@/utils/cn";

import { AppText } from "./AppText";

type TextFieldProps = TextInputProps & {
  label?: string;
  /** Shown in red under the field, and turns the border red. */
  error?: string;
  /** Grey helper text under the field when there's no error. */
  hint?: string;
  className?: string;
};

/** Text input with label, focus ring and error state from the design system. */
export function TextField({ label, error, hint, className, onFocus, onBlur, ...props }: TextFieldProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View className={className}>
      {label ? (
        <AppText variant="small" className="mb-2">
          {label}
        </AppText>
      ) : null}
      <TextInput
        placeholderTextColor={colors["text-faint"]}
        selectionColor={colors.primary}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        className={cn(
          "h-control rounded-small border bg-surface px-4 text-body text-text-primary",
          error ? "border-error" : focused ? "border-2 border-primary" : "border-border",
        )}
        {...props}
      />
      {error ? (
        <AppText variant="caption" tone="error" className="mt-1.5">
          {error}
        </AppText>
      ) : hint ? (
        <AppText variant="caption" tone="muted" className="mt-1.5">
          {hint}
        </AppText>
      ) : null}
    </View>
  );
}
