import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";

import { useTheme } from "@/theme";

/** Check mark in a thin orange ring, for the "Money sent" screen. */
export function SuccessBadge({ size = 104 }: { size?: number }) {
  const { colors } = useTheme();
  return (
    <View
      style={{ width: size, height: size, borderRadius: size / 2 }}
      className="items-center justify-center self-center border border-signal bg-signal-soft"
    >
      <Ionicons name="checkmark" size={size * 0.42} color={colors.accent} />
    </View>
  );
}
