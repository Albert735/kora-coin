import type { ReactNode } from "react";
import { View } from "react-native";

import { cn } from "@/utils/cn";

import { RevealText } from "../motion/RevealText";
import { AppText } from "../ui/AppText";

type ScreenHeaderProps = {
  /** Small line above, e.g. "All your". */
  eyebrow: string;
  /** Large light word, e.g. "Activity". */
  title: string;
  /** Optional button on the right. */
  action?: ReactNode;
  className?: string;
};

/** Top of a tab screen: small grey line and a large light title (revealed letter by letter), with a tiny orange marker. */
export function ScreenHeader({ eyebrow, title, action, className }: ScreenHeaderProps) {
  return (
    <View className={cn("flex-row items-end justify-between", className)}>
      <View className="flex-1">
        <View className="flex-row items-center gap-2">
          <View className="h-2 w-2 rounded-[2px] bg-signal" />
          <AppText tone="secondary">{eyebrow}</AppText>
        </View>
        <RevealText variant="hero" lineHeight={50} delay={80} className="mt-1">
          {title}
        </RevealText>
      </View>
      {action ? <View className="mb-1.5 ml-3">{action}</View> : null}
    </View>
  );
}
