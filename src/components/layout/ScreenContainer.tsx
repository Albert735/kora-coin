import { LinearGradient } from "expo-linear-gradient";
import type { ReactNode } from "react";
import { ScrollView, View } from "react-native";
import { SafeAreaView, type Edge } from "react-native-safe-area-context";

import { layout, useTheme } from "@/theme";
import { cn } from "@/utils/cn";

type ScreenContainerProps = {
  children: ReactNode;
  /** Scrollable by default. Set false for screens that fit (number pad, scanner). */
  scrollable?: boolean;
  /** Tab screens: leaves room at the bottom for the floating tab bar. */
  hasTabBar?: boolean;
  edges?: Edge[];
  className?: string;
};

/** Wraps every screen: background with the soft glow at the top, safe area and side padding. */
export function ScreenContainer({
  children,
  scrollable = true,
  hasTabBar = false,
  edges = hasTabBar ? ["top"] : ["top", "bottom"],
  className,
}: ScreenContainerProps) {
  const { gradients } = useTheme();
  const bottomSpace = hasTabBar ? layout.tabBarClearance : 32;

  return (
    <View className="flex-1 bg-background">
      <LinearGradient
        colors={gradients.screenGlow}
        locations={[0, 0.4, 0.75]}
        start={{ x: 0.15, y: 0 }}
        end={{ x: 0.6, y: 0.7 }}
        style={{ position: "absolute", top: 0, left: 0, right: 0, height: 520 }}
        pointerEvents="none"
      />
      <SafeAreaView edges={edges} className="flex-1">
        {scrollable ? (
          <ScrollView
            contentContainerClassName={cn("px-screen pt-3", className)}
            contentContainerStyle={{ paddingBottom: bottomSpace }}
            showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>
        ) : (
          <View className={cn("flex-1 px-screen pt-3", className)} style={{ paddingBottom: hasTabBar ? bottomSpace : 0 }}>
            {children}
          </View>
        )}
      </SafeAreaView>
    </View>
  );
}
