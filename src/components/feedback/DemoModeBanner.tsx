import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";

import { colors } from "@/theme";
import { cn } from "@/utils/cn";

import { AppText } from "../ui/AppText";

/** Amber pill shown on money screens: this build only uses test funds. */
export function DemoModeBanner({ className }: { className?: string }) {
  return (
    <View className={cn("flex-row items-center gap-1.5 self-start rounded-full bg-warning/15 px-3 py-1.5", className)}>
      <Ionicons name="flask" size={12} color={colors.warning} />
      <AppText variant="caption" tone="warning" className="font-bold">
        Demo mode: test funds only
      </AppText>
    </View>
  );
}
