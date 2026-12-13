import { Stack } from "expo-router";

import { useTheme } from "@/theme";

/** Profile pages: personal information, limits, security, change PIN, notifications, help. */
export default function SettingsLayout() {
  const { colors } = useTheme();
  return (
    <Stack
      screenOptions={{ headerShown: false, animation: "slide_from_right", contentStyle: { backgroundColor: colors.background } }}
    />
  );
}
