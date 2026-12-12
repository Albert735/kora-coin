import { Pressable, View } from "react-native";

import { cn } from "@/utils/cn";

import { AppText } from "../ui/AppText";

type SectionHeaderProps = {
  title: string;
  /** Optional link on the right, e.g. "See all". */
  actionLabel?: string;
  onActionPress?: () => void;
  className?: string;
};

/** Section title with an optional link on the right ("Recent · See all"). */
export function SectionHeader({ title, actionLabel, onActionPress, className }: SectionHeaderProps) {
  return (
    <View className={cn("flex-row items-center justify-between", className)}>
      <AppText variant="heading">{title}</AppText>
      {actionLabel ? (
        <Pressable accessibilityRole="button" onPress={onActionPress} hitSlop={8}>
          <AppText variant="small" tone="forest" weight="semibold" className="underline">
            {actionLabel}
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}
