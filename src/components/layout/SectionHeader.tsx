import { View } from "react-native";

import { cn } from "@/utils/cn";

import { AppText } from "../ui/AppText";
import { ArrowLink } from "../ui/ArrowLink";

type SectionHeaderProps = {
  title: string;
  /** Optional arrow link on the right, e.g. "See all". */
  actionLabel?: string;
  onActionPress?: () => void;
  className?: string;
};

/** Card or section title with an optional orange arrow link on the right ("Recent  → See all"). */
export function SectionHeader({ title, actionLabel, onActionPress, className }: SectionHeaderProps) {
  return (
    <View className={cn("flex-row items-center justify-between", className)}>
      <AppText variant="heading">{title}</AppText>
      {actionLabel ? <ArrowLink label={actionLabel} onPress={onActionPress} /> : null}
    </View>
  );
}
