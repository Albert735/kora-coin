import Ionicons from "@expo/vector-icons/Ionicons";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTheme } from "@/theme";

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

/**
 * Floating off-black bar. Every tab shows its icon and label; the active one is
 * brighter with a tiny orange square marker above it.
 */
export function BottomTabBar({ state, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  return (
    <View
      pointerEvents="box-none"
      className="absolute inset-x-0 bottom-0 px-screen"
      style={{ paddingBottom: Math.max(insets.bottom, 12) }}
    >
      <View
        className="flex-row items-center rounded-2xl border border-border-strong bg-card px-1 py-2"
      >
        {state.routes.map((route, index) => {
          const tab = TABS[route.name];
          if (!tab) return null;
          const isActive = state.index === index;

          const onPress = () => {
            const event = emitter.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
            if (!isActive && !event.defaultPrevented) navigateToTab(route.key);
          };

          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityLabel={tab.label}
              accessibilityState={{ selected: isActive }}
              onPress={onPress}
              className="flex-1 items-center py-1.5 active:opacity-60"
            >
              <View className={isActive ? "mb-1.5 h-1.5 w-1.5 rounded-[2px] bg-signal" : "mb-1.5 h-1.5 w-1.5"} />
              <Ionicons
                name={isActive ? tab.activeIcon : tab.icon}
                size={25}
                color={isActive ? colors.text : colors["text-faint"]}
              />
              <AppText variant="caption" tone={isActive ? "primary" : "faint"} className="mt-1" style={{ fontSize: 12.5 }}>
                {tab.label}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
