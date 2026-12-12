import { View } from "react-native";

import { AppText, TextField } from "@/components/ui";
import { formatLocalPhone, toLocalDigits } from "@/utils/phone";

type PhoneNumberFieldProps = {
  /** 9 local digits, e.g. "241234567". */
  value: string;
  onChange: (localDigits: string) => void;
  error?: string | null;
  onSubmit?: () => void;
};

/** Ghana phone input: fixed "🇬🇭 +233" chip, formats as "24 123 4567" while typing. Accepts a leading 0. */
export function PhoneNumberField({ value, onChange, error, onSubmit }: PhoneNumberFieldProps) {
  return (
    <TextField
      className="mt-8"
      label="Phone number"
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
      autoFocus
      returnKeyType="done"
      onSubmitEditing={onSubmit}
      error={error ?? undefined}
      hint="Use the number registered with your Mobile Money wallet."
    />
  );
}
