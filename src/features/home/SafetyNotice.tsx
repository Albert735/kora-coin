import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";

import { AppText, Card } from "@/components/ui";
import { colors } from "@/theme";

/** "Stay safe" reminder card on Home. */
export function SafetyNotice() {
  return (
    <Card className="flex-row items-center gap-4">
      <View className="h-12 w-12 items-center justify-center rounded-full bg-mint">
        <Ionicons name="shield-checkmark-outline" size={22} color={colors.forest} />
      </View>
      <View className="flex-1">
        <AppText weight="semibold">Stay safe</AppText>
        <AppText variant="small" tone="body" className="mt-0.5">
          Never share your PIN or recovery code with anyone, not even Kora Coin staff.
        </AppText>
      </View>
    </Card>
  );
}
