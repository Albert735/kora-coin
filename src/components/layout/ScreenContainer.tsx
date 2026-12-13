import type { ReactNode } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { SafeAreaView, type Edge } from "react-native-safe-area-context";

import { layout } from "@/theme";
import { cn } from "@/utils/cn";

import { OfflineBanner } from "../feedback/OfflineBanner";

type ScreenContainerProps = {
  children: ReactNode;
  /** Scrollable by default. Set false for screens that fit (number pad, scanner). */
  scrollable?: boolean;
  /** Tab screens: leaves room at the bottom for the floating tab bar. */
  hasTabBar?: boolean;
  /** Pinned to the bottom (usually the main button). Moves up with the keyboard. */
  footer?: ReactNode;
  edges?: Edge[];
  className?: string;
};

/** Wraps every screen: flat stage background, safe area, side padding and an optional pinned footer. */
export function ScreenContainer({
  children,
  scrollable = true,
  hasTabBar = false,
  footer,
  edges = hasTabBar ? ["top"] : ["top", "bottom"],
  className,
}: ScreenContainerProps) {
  const bottomSpace = hasTabBar ? layout.tabBarClearance : footer ? 16 : 32;

  return (
    <View className="flex-1 bg-background">
      <SafeAreaView edges={edges} className="flex-1">
        <OfflineBanner />
        <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === "ios" ? "padding" : undefined}>
          {scrollable ? (
            <ScrollView
              className="flex-1"
              contentContainerClassName={cn("px-screen pt-3", className)}
              contentContainerStyle={{ paddingBottom: bottomSpace, flexGrow: 1 }}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              {children}
            </ScrollView>
          ) : (
            <View className={cn("flex-1 px-screen pt-3", className)} style={{ paddingBottom: hasTabBar ? bottomSpace : 0 }}>
              {children}
            </View>
          )}
          {footer ? <View className="px-screen pb-3 pt-2">{footer}</View> : null}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}
