import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";

import { useTheme } from "@/theme";

/** Check mark in a glowing lime ring, for the "Money sent" screen. */
export function SuccessBadge({ size = 112 }: { size?: number }) {
  const { colors } = useTheme();
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        shadowColor: colors.lime,
        shadowOpacity: 0.5,
        shadowRadius: 28,
        shadowOffset: { width: 0, height: 0 },
        elevation: 10,
      }}
      className="items-center justify-center self-center border-2 border-lime bg-card"
    >
      <Ionicons name="checkmark" size={size * 0.46} color={colors.accent} />
    </View>
  );
}
