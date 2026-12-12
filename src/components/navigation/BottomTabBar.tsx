import Ionicons from "@expo/vector-icons/Ionicons";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors } from "@/theme";

import { AppText } from "../ui/AppText";
import type { IconName } from "../ui/IconButton";

/** Icon and label for each tab, keyed by the route file name in src/app/(tabs). */
const TABS: Record<string, { label: string; icon: IconName; activeIcon: IconName }> = {
  index: { label: "Home", icon: "home-outline", activeIcon: "home" },
  markets: { label: "Markets", icon: "stats-chart-outline", activeIcon: "stats-chart" },
  scan: { label: "Scan", icon: "scan-outline", activeIcon: "scan" },
  activity: { label: "Activity", icon: "time-outline", activeIcon: "time" },
  profile: { label: "Profile", icon: "person-outline", activeIcon: "person" },
};

/** Floating white pill tab bar. Scan sits in the middle as a forest button with a lime icon. */
export function BottomTabBar({ state, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      pointerEvents="box-none"
      className="absolute inset-x-0 bottom-0 items-center"
      style={{ paddingBottom: Math.max(insets.bottom, 12) }}
    >
      <View
        className="flex-row items-center rounded-full border border-border bg-background px-2 py-2"
        style={{ shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 20, shadowOffset: { width: 0, height: 6 }, elevation: 6 }}
      >
        {state.routes.map((route, index) => {
          const tab = TABS[route.name];
          if (!tab) return null;
          const isActive = state.index === index;

          const onPress = () => {
            const event = emitter.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
            if (!isActive && !event.defaultPrevented) navigateToTab(route.key);
          };

          if (route.name === "scan") {
            return (
              <Pressable
                key={route.key}
                accessibilityRole="button"
                accessibilityLabel={tab.label}
                accessibilityState={{ selected: isActive }}
                onPress={onPress}
                className="mx-1 h-12 w-12 items-center justify-center rounded-full bg-forest active:bg-ink"
              >
                <Ionicons name="scan" size={22} color={colors.primary} />
              </Pressable>
            );
          }

          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityLabel={tab.label}
              accessibilityState={{ selected: isActive }}
              onPress={onPress}
              className="w-16 items-center gap-1 py-1"
            >
              <Ionicons name={isActive ? tab.activeIcon : tab.icon} size={22} color={isActive ? colors.forest : colors.muted} />
              <AppText variant="tiny" tone={isActive ? "forest" : "muted"} weight={isActive ? "bold" : "medium"}>
                {tab.label}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
