import Ionicons from "@expo/vector-icons/Ionicons";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors } from "@/theme";
import { cn } from "@/utils/cn";

import type { IconName } from "../ui/IconButton";
import { AppText } from "../ui/AppText";

/** Icon and label for each tab, keyed by the route file name in src/app/(tabs). */
const TABS: Record<string, { label: string; icon: IconName; activeIcon: IconName }> = {
  index: { label: "Home", icon: "home-outline", activeIcon: "home" },
  markets: { label: "Markets", icon: "stats-chart-outline", activeIcon: "stats-chart" },
  scan: { label: "Scan", icon: "scan-outline", activeIcon: "scan" },
  activity: { label: "Activity", icon: "time-outline", activeIcon: "time" },
  profile: { label: "Profile", icon: "person-outline", activeIcon: "person" },
};

/** Floating pill tab bar from the design. Scan sits in the middle as a lime button. */
export function BottomTabBar({ state, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      pointerEvents="box-none"
      className="absolute inset-x-0 bottom-0 items-center"
      style={{ paddingBottom: Math.max(insets.bottom, 12) }}
    >
      <View className="flex-row items-center rounded-large border border-border bg-surface px-2 py-2">
        {state.routes.map((route, index) => {
          const tab = TABS[route.name];
          if (!tab) return null;
          const isActive = state.index === index;
          const isScan = route.name === "scan";

          const onPress = () => {
            const event = emitter.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
            if (!isActive && !event.defaultPrevented) navigateToTab(route.key);
          };

          if (isScan) {
            return (
              <Pressable
                key={route.key}
                accessibilityRole="button"
                accessibilityLabel={tab.label}
                accessibilityState={{ selected: isActive }}
                onPress={onPress}
                className="mx-1 h-12 w-12 items-center justify-center rounded-full bg-primary active:opacity-80"
              >
                <Ionicons name="scan" size={22} color={colors["on-primary"]} />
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
              <Ionicons
                name={isActive ? tab.activeIcon : tab.icon}
                size={22}
                color={isActive ? colors.primary : colors["text-muted"]}
              />
              <AppText variant="tiny" tone={isActive ? "accent" : "muted"} className={cn(isActive && "font-bold")}>
                {tab.label}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
