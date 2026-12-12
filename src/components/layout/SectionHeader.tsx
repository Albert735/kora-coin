import { Pressable, View } from "react-native";

import { cn } from "@/utils/cn";

import { AppText } from "../ui/AppText";

type SectionHeaderProps = {
  title: string;
  /** Optional lime link on the right, e.g. "See all". */
  actionLabel?: string;
  onActionPress?: () => void;
  className?: string;
};

/** Card or section title with an optional lime link on the right ("Recent · See all"). */
export function SectionHeader({ title, actionLabel, onActionPress, className }: SectionHeaderProps) {
  return (
    <View className={cn("flex-row items-center justify-between", className)}>
      <AppText variant="heading">{title}</AppText>
      {actionLabel ? (
        <Pressable accessibilityRole="button" onPress={onActionPress} hitSlop={8}>
          <AppText variant="small" tone="accent" weight="medium">
            {actionLabel}
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}
