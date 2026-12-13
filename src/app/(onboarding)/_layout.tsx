import { Stack } from "expo-router";

import { useTheme } from "@/theme";

/** Welcome opens first when the group is entered. */
export const unstable_settings = { initialRouteName: "welcome" };

/** Onboarding screens, in order. */
export default function OnboardingLayout() {
  const { colors } = useTheme();
  return (
    <Stack
      screenOptions={{ headerShown: false, animation: "slide_from_right", contentStyle: { backgroundColor: colors.background } }}
    >
      <Stack.Screen name="welcome" />
      <Stack.Screen name="phone" />
      <Stack.Screen name="verify-code" />
      <Stack.Screen name="create-pin" />
      <Stack.Screen name="confirm-pin" />
      <Stack.Screen name="face-id" />
      <Stack.Screen name="your-details" />
      <Stack.Screen name="ghana-card" />
      <Stack.Screen name="selfie" />
      <Stack.Screen name="verification-status" options={{ gestureEnabled: false }} />
    </Stack>
  );
}
