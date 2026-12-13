import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, View } from "react-native";

import { useTheme } from "@/theme";
import { cn } from "@/utils/cn";

import { haptic } from "../motion/haptics";
import { AppText } from "./AppText";

type NumberPadProps = {
  /** Called with "0"–"9", "." or "back". */
  onKeyPress: (key: string) => void;
  /** Shows a "." key bottom-left (for amounts). Off for codes and PINs. */
  allowDecimal?: boolean;
  className?: string;
};

const ROWS = [
  ["1", "2", "3"],
  ["4", "5", "6"],
  ["7", "8", "9"],
];

/** On-screen keypad with big condensed digits, used for codes, PINs and amounts. */
export function NumberPad({ onKeyPress, allowDecimal = false, className }: NumberPadProps) {
  const { colors } = useTheme();

  const key = (value: string) => (
    <Pressable
      key={value}
      accessibilityRole="button"
      accessibilityLabel={value === "back" ? "Delete" : value}
      onPress={() => {
        haptic.tap();
        onKeyPress(value);
      }}
      className="h-16 flex-1 items-center justify-center rounded-full active:bg-card-raised"
    >
      {value === "back" ? (
        <Ionicons name="backspace-outline" size={26} color={colors.text} />
      ) : (
        <AppText variant="amount-sm" style={{ fontSize: 32, lineHeight: 38 }}>
          {value}
        </AppText>
      )}
    </Pressable>
  );

  return (
    <View className={cn("gap-1", className)}>
      {ROWS.map((row) => (
        <View key={row.join("")} className="flex-row">
          {row.map(key)}
        </View>
      ))}
      <View className="flex-row">
        {allowDecimal ? key(".") : <View className="h-16 flex-1" />}
        {key("0")}
        {key("back")}
      </View>
    </View>
  );
}
