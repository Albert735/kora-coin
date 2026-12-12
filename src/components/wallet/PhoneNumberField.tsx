import { View } from "react-native";

import { formatLocalPhone, toLocalDigits } from "@/utils/phone";

import { AppText } from "../ui/AppText";
import { TextField } from "../ui/TextField";

type PhoneNumberFieldProps = {
  /** 9 local digits, e.g. "241234567". */
  value: string;
  onChange: (localDigits: string) => void;
  label?: string;
  hint?: string;
  error?: string | null;
  autoFocus?: boolean;
  onSubmit?: () => void;
  className?: string;
};

/** Ghana phone input: fixed "🇬🇭 +233" chip, formats as "24 123 4567" while typing. Accepts a leading 0. */
export function PhoneNumberField({
  value,
  onChange,
  label = "Phone number",
  hint,
  error,
  autoFocus,
  onSubmit,
  className,
}: PhoneNumberFieldProps) {
  return (
    <TextField
      className={className}
      label={label}
      leading={
        <View className="flex-row items-center gap-2 border-r border-border-strong pr-3">
          <AppText>🇬🇭</AppText>
          <AppText weight="semibold">+233</AppText>
        </View>
      }
      value={formatLocalPhone(value)}
      onChangeText={(text) => onChange(toLocalDigits(text))}
      placeholder="24 123 4567"
      keyboardType="phone-pad"
      textContentType="telephoneNumber"
      autoComplete="tel"
      maxLength={12}
      autoFocus={autoFocus}
      returnKeyType="done"
      onSubmitEditing={onSubmit}
      error={error ?? undefined}
      hint={hint}
    />
  );
}
