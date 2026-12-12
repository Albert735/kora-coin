import type { ReactNode } from "react";
import { View } from "react-native";

import { cn } from "@/utils/cn";

import { AppText } from "../ui/AppText";

type ScreenHeaderProps = {
  /** Small line above, e.g. "Move your" or "All your". */
  eyebrow: string;
  /** Big uppercase word, e.g. "MONEY" or "ACTIVITY". */
  title: string;
  /** Optional button on the right (QR, calendar, bell). */
  action?: ReactNode;
  className?: string;
};

/** Top of a tab screen: small grey line + huge condensed uppercase word. */
export function ScreenHeader({ eyebrow, title, action, className }: ScreenHeaderProps) {
  return (
    <View className={cn("flex-row items-end justify-between", className)}>
      <View className="flex-1">
        <AppText variant="heading" tone="secondary" weight="regular" style={{ fontSize: 20, lineHeight: 26 }}>
          {eyebrow}
        </AppText>
        <AppText variant="hero" numberOfLines={1} adjustsFontSizeToFit>
          {title}
        </AppText>
      </View>
      {action ? <View className="mb-2 ml-3">{action}</View> : null}
    </View>
  );
}
