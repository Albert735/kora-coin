import Ionicons from "@expo/vector-icons/Ionicons";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import { Pressable, useWindowDimensions, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTheme } from "@/theme";

import { AppText } from "../ui/AppText";
import type { IconName } from "../ui/IconButton";
import { TabBarBackdrop } from "./TabBarBackdrop";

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
 * into a pill with a soft orange wash, orange outline and its label.
 * Content scrolling under it is blurred and faded first (TabBarBackdrop).
 */
export function BottomTabBar({
  state,
  emitter,
  navigateToTab,
}: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  // Big buttons (54pt), shrinking only on narrow phones so all five tabs fit.
  // Room = screen − side margins (40) − bar padding (16) − gaps (24) − active pill (~125), shared by 4 circles.
  const size = Math.max(
    44,
    Math.min(54, Math.floor((width - 40 - 16 - 24 - 125) / 4)),
  );
  const bottomPadding = Math.max(insets.bottom, 12);
  // Blur zone: the bar itself (buttons + padding + border) plus a fade above it.
  const backdropHeight = size + 18 + bottomPadding + 56;

  return (
    <>
      <TabBarBackdrop height={backdropHeight} />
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
              const event = emitter.emit({
                type: "tabPress",
                target: route.key,
                canPreventDefault: true,
              });
              if (!isActive && !event.defaultPrevented)
                navigateToTab(route.key);
            };

            return (
              <Pressable
                key={route.key}
                accessibilityRole="button"
                accessibilityLabel={tab.label}
                accessibilityState={{ selected: isActive }}
                onPress={onPress}
                style={
                  isActive ? { height: size } : { height: size, width: size }
                }
                className={
                  isActive
                    ? "flex-row items-center gap-2 rounded-full border border-signal/60 bg-signal-soft px-4"
                    : "items-center justify-center rounded-full border border-border bg-circle active:bg-card-raised"
                }
              >
                <Ionicons
                  name={tab.icon}
                  size={Math.round(size * 0.44)}
                  color={isActive ? colors.accent : colors["text-secondary"]}
                />
                {isActive ? (
                  <AppText
                    weight="medium"
                    style={{ fontSize: 16, lineHeight: 22 }}
                  >
                    {tab.label}
                  </AppText>
                ) : null}
              </Pressable>
            );
          })}
        </View>
      </View>
    </>
  );
}
