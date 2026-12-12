import type { ReactNode } from "react";
import { ScrollView, View } from "react-native";
import { SafeAreaView, type Edge } from "react-native-safe-area-context";

import { cn } from "@/utils/cn";

type ScreenContainerProps = {
  children: ReactNode;
  /** Scrollable by default. Set false for screens that fit (PIN pad, scanner). */
  scrollable?: boolean;
  edges?: Edge[];
  className?: string;
};

/** Wraps every screen: background color, safe area and side padding. */
export function ScreenContainer({ children, scrollable = true, edges = ["top", "bottom"], className }: ScreenContainerProps) {
  return (
    <SafeAreaView edges={edges} className="flex-1 bg-background">
      {scrollable ? (
        <ScrollView contentContainerClassName={cn("px-screen pb-10", className)} showsVerticalScrollIndicator={false}>
          {children}
        </ScrollView>
      ) : (
        <View className={cn("flex-1 px-screen", className)}>{children}</View>
      )}
    </SafeAreaView>
  );
}
