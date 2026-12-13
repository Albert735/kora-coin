import { Stack } from "expo-router";

import { useTheme } from "@/theme";

/** Cash out: pick your MoMo wallet → amount → review and PIN → done. */
export default function CashOutLayout() {
  const { colors } = useTheme();
  return (
    <Stack screenOptions={{ headerShown: false, animation: "slide_from_right", contentStyle: { backgroundColor: colors.background } }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="amount" />
      <Stack.Screen name="review" />
      <Stack.Screen name="done" options={{ gestureEnabled: false, animation: "fade" }} />
    </Stack>
  );
}
