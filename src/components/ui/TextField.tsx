import { useState } from "react";
import { TextInput, View, type TextInputProps } from "react-native";

import { colors, fonts } from "@/theme";
import { cn } from "@/utils/cn";

import { AppText } from "./AppText";

type TextFieldProps = TextInputProps & {
  label?: string;
  /** Shown in red under the field, and turns the outline red. */
  error?: string;
  /** Grey helper text under the field when there's no error. */
  hint?: string;
  className?: string;
};

/** Text input: grey outline, forest outline when focused, red with a message on error. */
export function TextField({ label, error, hint, className, onFocus, onBlur, style, ...props }: TextFieldProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View className={className}>
      {label ? (
        <AppText variant="small" weight="semibold" className="mb-2">
          {label}
        </AppText>
      ) : null}
      <TextInput
        placeholderTextColor={colors.muted}
        selectionColor={colors.forest}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        className={cn(
          "h-14 rounded-input bg-background px-4 text-body text-ink",
          error ? "border-2 border-error" : focused ? "border-2 border-forest" : "border border-border-strong",
        )}
        style={[{ fontFamily: fonts.regular }, style]}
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
