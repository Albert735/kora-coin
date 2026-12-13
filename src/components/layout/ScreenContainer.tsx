import type { ReactNode } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
  type Edge,
} from "react-native-safe-area-context";

import { layout } from "@/theme";
import { cn } from "@/utils/cn";

import { OfflineBanner } from "../feedback/OfflineBanner";
import { BottomBlur } from "./BottomBlur";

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

/** How tall the blur/fade is above a footer, or at the bottom edge. */
const FADE_HEIGHT = 40;

/**
 * Wraps every screen: flat stage background, safe area, side padding and an optional pinned footer.
 * Scrolling content blurs and fades out at the bottom (above the footer, or under the home
 * indicator) instead of being cut off with a hard edge. Tab screens get this from the tab bar.
 */
export function ScreenContainer({
  children,
  scrollable = true,
  hasTabBar = false,
  footer,
  edges,
  className,
}: ScreenContainerProps) {
  const insets = useSafeAreaInsets();
  // Without a footer, scrolling content runs to the very bottom (under the home indicator) and fades there.
  const runsToBottom = scrollable && !hasTabBar && !footer;
  const safeEdges =
    edges ?? (hasTabBar || runsToBottom ? ["top"] : ["top", "bottom"]);
  const fadeHeight = runsToBottom ? insets.bottom + FADE_HEIGHT : FADE_HEIGHT;
  const bottomSpace = hasTabBar
    ? layout.tabBarClearance
    : footer
      ? 16 + FADE_HEIGHT / 2
      : insets.bottom + 32;

  return (
    <View className="flex-1 bg-background">
      <SafeAreaView edges={safeEdges} className="flex-1">
        <OfflineBanner />
        <KeyboardAvoidingView
          className="flex-1"
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          {scrollable ? (
            <View className="flex-1">
              <ScrollView
                className="flex-1"
                contentContainerClassName={cn("px-screen pt-3", className)}
                contentContainerStyle={{
                  paddingBottom: bottomSpace,
                  flexGrow: 1,
                }}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
              >
                {children}
              </ScrollView>
              {hasTabBar ? null : <BottomBlur height={fadeHeight} />}
            </View>
          ) : (
            <View
              className={cn("flex-1 px-screen pt-3", className)}
              style={{ paddingBottom: hasTabBar ? bottomSpace : 0 }}
            >
              {children}
            </View>
          )}
          {footer ? (
            <View className="px-screen pb-3 pt-2">{footer}</View>
          ) : null}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}
