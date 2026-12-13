import { Stack } from "expo-router";

import { useTheme } from "@/theme";

/** Convert: amounts → preview → done. */
export default function ConvertLayout() {
  const { colors } = useTheme();
  return (
    <Stack screenOptions={{ headerShown: false, animation: "slide_from_right", contentStyle: { backgroundColor: colors.background } }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="preview" />
      <Stack.Screen name="done" options={{ gestureEnabled: false, animation: "fade" }} />
    </Stack>
  );
}
