import { View } from "react-native";

import { AppText } from "@/components/ui";
import { cn } from "@/utils/cn";

type StepTitleProps = {
  title: string;
  subtitle?: string;
  className?: string;
};

/** Large light question-style title with a short explanation under it. */
export function StepTitle({ title, subtitle, className }: StepTitleProps) {
  return (
    <View className={cn("mt-8", className)}>
      <AppText weight="light" style={{ fontSize: 32, lineHeight: 38, letterSpacing: -0.8 }}>
        {title}
      </AppText>
      {subtitle ? (
        <AppText tone="secondary" className="mt-2" style={{ fontSize: 15, lineHeight: 21 }}>
          {subtitle}
        </AppText>
      ) : null}
    </View>
  );
}
