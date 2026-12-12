import { router } from "expo-router";
import type { ReactNode } from "react";
import { View } from "react-native";

import { AppText } from "../ui/AppText";
import { IconButton } from "../ui/IconButton";

type TopBarProps = {
  /** Small centred title, e.g. "Enter amount". */
  title: string;
  /** Hide the back button (e.g. on a success screen). */
  canGoBack?: boolean;
  onBack?: () => void;
  /** Optional button on the right. */
  action?: ReactNode;
};

/** Top of a flow screen: round back button, centred title, optional right button. */
export function TopBar({ title, canGoBack = true, onBack, action }: TopBarProps) {
  return (
    <View className="h-12 flex-row items-center justify-between">
      <View className="w-11">
        {canGoBack ? <IconButton icon="chevron-back" label="Back" onPress={onBack ?? (() => router.back())} /> : null}
      </View>
      <AppText variant="title">{title}</AppText>
      <View className="w-11 items-end">{action}</View>
    </View>
  );
}
