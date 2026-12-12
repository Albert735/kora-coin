import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";

import { useTheme } from "@/theme";
import { cn } from "@/utils/cn";

import { AppText } from "../ui/AppText";

/** Small pill shown on money screens: this build only uses test funds. */
export function DemoModeBanner({ className }: { className?: string }) {
  const { colors } = useTheme();
  return (
    <View
      className={cn(
        "flex-row items-center gap-1.5 self-start rounded-full border border-border bg-warning-surface px-3 py-1.5",
        className,
      )}
    >
      <Ionicons name="flask-outline" size={12} color={colors.warning} />
      <AppText variant="caption" tone="warning">
        Demo mode: test funds only
      </AppText>
    </View>
  );
}
