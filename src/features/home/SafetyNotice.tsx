import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";

import { AppText, Card } from "@/components/ui";
import { colors } from "@/theme";

/** "Stay safe" reminder card on Home. */
export function SafetyNotice() {
  return (
    <Card className="flex-row items-start gap-3">
      <Ionicons name="shield-checkmark" size={20} color={colors.primary} />
      <View className="flex-1">
        <AppText variant="small" className="font-bold">
          Stay safe
        </AppText>
        <AppText variant="caption" tone="muted" className="mt-0.5">
          Never share your PIN or recovery code with anyone, not even Kora Coin staff.
        </AppText>
      </View>
    </Card>
  );
}
