import Ionicons from "@expo/vector-icons/Ionicons";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTheme } from "@/theme";

import { AppText } from "../ui/AppText";
import type { IconName } from "../ui/IconButton";

/** Icon and label for each tab, keyed by the route file name in src/app/(tabs). */
const TABS: Record<string, { label: string; icon: IconName }> = {
  index: { label: "Home", icon: "home-outline" },
  markets: { label: "Markets", icon: "stats-chart-outline" },
  scan: { label: "Scan", icon: "scan-outline" },
  activity: { label: "Activity", icon: "time-outline" },
  profile: { label: "Profile", icon: "person-outline" },
};

/**
 * Floating dark pill. Each tab is an icon in a circle; the active tab grows
 * into an olive pill with a lime outline and its label.
 */
export function BottomTabBar({ state, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  return (
    <View
      pointerEvents="box-none"
      className="absolute inset-x-0 bottom-0 items-center px-screen"
      style={{ paddingBottom: Math.max(insets.bottom, 12) }}
    >
      <View className="flex-row items-center gap-1.5 rounded-full border border-border-strong bg-card p-1.5">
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
              className={
                isActive
                  ? "h-11 flex-row items-center gap-2 rounded-full border border-accent/60 bg-olive px-4"
                  : "h-11 w-11 items-center justify-center rounded-full border border-border bg-circle active:bg-card-raised"
              }
            >
              <Ionicons name={tab.icon} size={19} color={isActive ? colors.accent : colors["text-secondary"]} />
              {isActive ? (
                <AppText variant="small" weight="semibold">
                  {tab.label}
                </AppText>
              ) : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
