import { Stack } from "expo-router";

import { useTheme } from "@/theme";

/** Send flow: pick recipient → amount → review → success. */
export default function SendLayout() {
  const { colors } = useTheme();
  return (
    <Stack
      screenOptions={{ headerShown: false, animation: "slide_from_right", contentStyle: { backgroundColor: colors.background } }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="amount" />
      <Stack.Screen name="review" />
      <Stack.Screen name="success" options={{ gestureEnabled: false, animation: "fade" }} />
    </Stack>
  );
}
