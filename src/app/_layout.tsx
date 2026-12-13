import "../../global.css";

import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { AppLock } from "@/features/lock";
import { AlertsProvider } from "@/store/AlertsProvider";
import { NotificationsProvider } from "@/store/NotificationsProvider";
import { SessionProvider, useSession } from "@/store/SessionProvider";
import { SettingsProvider, useSettings } from "@/store/SettingsProvider";
import { WalletProvider } from "@/store/WalletProvider";
import { fontFiles, ThemeProvider, useTheme } from "@/theme";

SplashScreen.preventAutoHideAsync().catch(() => {});

/**
 * Onboarding until the user finishes it, then the tabs.
 * Stack.Protected swaps between them automatically when isOnboarded changes.
 */
function RootStack() {
  const { scheme, colors } = useTheme();
  const { isReady: sessionReady, isOnboarded } = useSession();
  const { isReady: settingsReady } = useSettings();
  const isReady = sessionReady && settingsReady;

  useEffect(() => {
    if (isReady) SplashScreen.hideAsync().catch(() => {});
  }, [isReady]);

  if (!isReady) return null;

  return (
    <>
      <StatusBar style={scheme === "dark" ? "light" : "dark"} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
        <Stack.Protected guard={isOnboarded} redirectTo="/welcome">
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="send" />
          <Stack.Screen name="receive" />
          <Stack.Screen name="add-money" />
          <Stack.Screen name="cash-out" />
          <Stack.Screen name="convert" />
          <Stack.Screen name="markets/[pair]" />
          <Stack.Screen name="transaction/[id]" />
          <Stack.Screen name="settings" />
          <Stack.Screen name="notifications" />
          <Stack.Screen name="asset/[code]" />
        </Stack.Protected>
        <Stack.Protected guard={!isOnboarded} redirectTo="/">
          <Stack.Screen name="(onboarding)" />
        </Stack.Protected>
      </Stack>
      <AppLock />
    </>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(fontFiles);
  if (!fontsLoaded && !fontError) return null;

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <SessionProvider>
          <SettingsProvider>
            <WalletProvider>
              <AlertsProvider>
                <NotificationsProvider>
                  <RootStack />
                </NotificationsProvider>
              </AlertsProvider>
            </WalletProvider>
          </SettingsProvider>
        </SessionProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
