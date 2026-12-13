import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";

import { useIsOnline } from "@/hooks/useIsOnline";
import { useTheme } from "@/theme";

import { AppText } from "../ui/AppText";

/** Thin strip at the top of every screen while the phone is offline (screen 50). */
export function OfflineBanner() {
  const isOnline = useIsOnline();
  const { colors } = useTheme();
  if (isOnline) return null;
  return (
    <View
      accessibilityRole="alert"
      className="mx-screen mt-2 flex-row items-center justify-center gap-2 rounded-full border border-border bg-warning-surface px-4 py-2"
    >
      <Ionicons name="cloud-offline-outline" size={16} color={colors.warning} />
      <AppText variant="small" tone="warning">
        You're offline. Showing saved info
      </AppText>
    </View>
  );
}
