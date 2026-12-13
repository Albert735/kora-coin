import { Stack } from "expo-router";

import { useTheme } from "@/theme";

/** Add money: pick your MoMo wallet → amount → approve on your phone. */
export default function AddMoneyLayout() {
  const { colors } = useTheme();
  return (
    <Stack screenOptions={{ headerShown: false, animation: "slide_from_right", contentStyle: { backgroundColor: colors.background } }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="amount" />
      <Stack.Screen name="approve" options={{ gestureEnabled: false }} />
    </Stack>
  );
}
