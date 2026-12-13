import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, View } from "react-native";

import { useTheme } from "@/theme";

/** Round button between the two cards that swaps From and To. */
export function SwapButton({ onPress }: { onPress: () => void }) {
  const { colors } = useTheme();
  return (
    <View className="z-10 -my-4 items-center">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Swap"
        onPress={onPress}
        className="h-11 w-11 items-center justify-center rounded-full border-4 border-background bg-card-raised active:opacity-70"
      >
        <Ionicons name="swap-vertical" size={18} color={colors.text} />
      </Pressable>
    </View>
  );
}
