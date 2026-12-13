import type { ReactNode } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets, type Edge } from "react-native-safe-area-context";

import { useIsOnline } from "@/hooks/useIsOnline";
import { layout } from "@/theme";
import { cn } from "@/utils/cn";

import { OfflineBanner } from "../feedback/OfflineBanner";
import { EdgeBlur } from "./EdgeBlur";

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

/** How tall the blur/fade is beyond the safe area (top) or above a footer (bottom). */
const FADE_HEIGHT = 40;
/** Space between the status bar and the first thing on the screen. */
const TOP_GAP = 12;

/**
 * Wraps every screen: flat stage background, safe area, side padding and an optional pinned footer.
 * Scrolling content runs under the status bar and blurs out there, and blurs and fades at the
 * bottom (above the footer, or under the home indicator) instead of being cut off with a hard line.
 * Tab screens get the bottom one from the tab bar.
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
  const isOnline = useIsOnline();

  if (!scrollable) {
    // Fixed screens (number pad, scanner): plain safe area, nothing scrolls under the edges.
    return (
      <View className="flex-1 bg-background">
        <SafeAreaView edges={edges ?? (hasTabBar ? ["top"] : ["top", "bottom"])} className="flex-1">
          <OfflineBanner />
          <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === "ios" ? "padding" : undefined}>
            <View
              className={cn("flex-1 px-screen pt-3", className)}
              style={{ paddingBottom: hasTabBar ? layout.tabBarClearance : 0 }}
            >
              {children}
            </View>
            {footer ? <View className="px-screen pb-3 pt-2">{footer}</View> : null}
          </KeyboardAvoidingView>
        </SafeAreaView>
      </View>
    );
  }

  // Without a footer or tab bar, content also runs to the very bottom and fades under the home indicator.
  const runsToBottom = !hasTabBar && !footer;
  const safeEdges: Edge[] = edges ?? (runsToBottom || hasTabBar ? [] : ["bottom"]);
  const bottomFade = runsToBottom ? insets.bottom + FADE_HEIGHT : FADE_HEIGHT;
  const bottomSpace = hasTabBar ? layout.tabBarClearance : footer ? 16 + FADE_HEIGHT / 2 : insets.bottom + 32;
  // Offline: the banner sits under the status bar and the content starts below it.
  const topSpace = isOnline ? insets.top + TOP_GAP : TOP_GAP;

  return (
    <View className="flex-1 bg-background">
      <SafeAreaView edges={safeEdges} className="flex-1">
        {isOnline ? null : (
          <View style={{ paddingTop: insets.top }}>
            <OfflineBanner />
          </View>
        )}
        <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === "ios" ? "padding" : undefined}>
          <View className="flex-1">
            <ScrollView
              className="flex-1"
              contentContainerClassName={cn("px-screen", className)}
              contentContainerStyle={{ paddingTop: topSpace, paddingBottom: bottomSpace, flexGrow: 1 }}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              scrollIndicatorInsets={{ top: insets.top }}
            >
              {children}
            </ScrollView>
            {isOnline ? <EdgeBlur edge="top" height={insets.top + FADE_HEIGHT / 2} /> : null}
            {hasTabBar ? null : <EdgeBlur height={bottomFade} />}
          </View>
          {footer ? <View className="px-screen pb-3 pt-2">{footer}</View> : null}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}
