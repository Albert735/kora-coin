import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";

import { AppText } from "@/components/ui";
import { useTheme } from "@/theme";
import { cn } from "@/utils/cn";

/** Shown on review the first time you send to someone: check the name, and watch for scams. */
export function FirstTimeWarning({ firstName, className }: { firstName: string; className?: string }) {
  const { colors } = useTheme();
  return (
    <View className={cn("rounded-tile border border-warning/40 bg-warning-surface p-4", className)}>
      <View className="flex-row items-center gap-2">
        <Ionicons name="shield-outline" size={18} color={colors.warning} />
        <AppText weight="semibold" tone="warning">
          First time sending to {firstName}
        </AppText>
      </View>
      <AppText variant="small" className="mt-2">
        Confirm the name and number with them directly before you send.
      </AppText>
      <AppText variant="small" tone="secondary" className="mt-1">
        Did someone you just met, or someone claiming to be from Kora Coin, ask you to send money? Stop. It's probably a scam.
      </AppText>
    </View>
  );
}
