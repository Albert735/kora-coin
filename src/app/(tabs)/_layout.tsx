import { Tabs } from "expo-router/js-tabs";

import { BottomTabBar } from "@/components/navigation";
import { useTheme } from "@/theme";

/** Bottom tabs: Home, Markets, Scan, Activity, Profile. Order here = order in the bar. Screens fade between tabs. */
export default function TabsLayout() {
  const { colors } = useTheme();
  return (
    <Tabs
      tabBar={(props) => <BottomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: colors.background },
        // Screens cross-fade when switching tabs, in time with the tab bar's pill.
        animation: "fade",
        transitionSpec: { animation: "timing", config: { duration: 220 } },
      }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="markets" />
      <Tabs.Screen name="scan" />
      <Tabs.Screen name="activity" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
