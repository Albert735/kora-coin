import type { ReactNode } from "react";
import { ScrollView, View } from "react-native";
import { SafeAreaView, type Edge } from "react-native-safe-area-context";

import { layout } from "@/theme";
import { cn } from "@/utils/cn";

type ScreenContainerProps = {
  children: ReactNode;
  /** Scrollable by default. Set false for screens that fit (PIN pad, scanner). */
  scrollable?: boolean;
  /** Tab screens: leaves room at the bottom for the floating tab bar. */
  hasTabBar?: boolean;
  edges?: Edge[];
  className?: string;
};

/** Wraps every screen: background color, safe area and side padding. */
export function ScreenContainer({
  children,
  scrollable = true,
  hasTabBar = false,
  edges = hasTabBar ? ["top"] : ["top", "bottom"],
  className,
}: ScreenContainerProps) {
  const bottomSpace = hasTabBar ? layout.tabBarClearance : 40;

  return (
    <SafeAreaView edges={edges} className="flex-1 bg-background">
      {scrollable ? (
        <ScrollView
          contentContainerClassName={cn("px-screen pt-2", className)}
          contentContainerStyle={{ paddingBottom: bottomSpace }}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View className={cn("flex-1 px-screen", className)} style={{ paddingBottom: hasTabBar ? bottomSpace : 0 }}>
          {children}
        </View>
      )}
    </SafeAreaView>
  );
}
