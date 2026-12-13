import type { BottomTabBarProps } from "expo-router/js-tabs";
import { useWindowDimensions, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { EdgeBlur } from "../layout/EdgeBlur";
import type { IconName } from "../ui/IconButton";
import { TabButton } from "./TabButton";

/** Icon and label for each tab, keyed by the route file name in src/app/(tabs). */
const TABS: Record<string, { label: string; icon: IconName }> = {
  index: { label: "Home", icon: "home-outline" },
  markets: { label: "Markets", icon: "stats-chart-outline" },
  scan: { label: "Scan", icon: "scan-outline" },
  activity: { label: "Activity", icon: "time-outline" },
  profile: { label: "Profile", icon: "person-outline" },
};

/**
 * Floating dark pill. Each tab is an icon in a circle; the active tab grows into a pill
 * with a soft orange wash, orange outline and its label, animated in TabButton.
 * Content scrolling under it is blurred and faded first (EdgeBlur).
 */
export function BottomTabBar({ state, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  // Big buttons (54pt), shrinking only on narrow phones so all five tabs fit.
  // Room = screen − side margins (40) − bar padding (16) − gaps (24) − active pill (~125), shared by 4 circles.
  const size = Math.max(44, Math.min(54, Math.floor((width - 40 - 16 - 24 - 125) / 4)));
  const bottomPadding = Math.max(insets.bottom, 12);
  // Blur zone: the bar itself (buttons + padding + border) plus a fade above it.
  const backdropHeight = size + 18 + bottomPadding + 56;

  return (
    <>
      <EdgeBlur height={backdropHeight} />
      <View
        pointerEvents="box-none"
        className="absolute inset-x-0 bottom-0 items-center px-screen"
        style={{ paddingBottom: bottomPadding }}
      >
        <View className="w-full flex-row items-center justify-between gap-1.5 rounded-full border border-border-strong bg-card p-2">
          {state.routes.map((route, index) => {
            const tab = TABS[route.name];
            if (!tab) return null;
            const isActive = state.index === index;

            const onPress = () => {
              const event = emitter.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
              if (!isActive && !event.defaultPrevented) navigateToTab(route.key);
            };

            return (
              <TabButton
                // By name, not route.key: a tab's key can change the first time it opens, which would
                // remount the button and skip its animation.
                key={route.name}
                label={tab.label}
                icon={tab.icon}
                isActive={isActive}
                size={size}
                onPress={onPress}
              />
            );
          })}
        </View>
      </View>
    </>
  );
}
