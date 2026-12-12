import { View } from "react-native";

import { AppText } from "@/components/ui";
import { cn } from "@/utils/cn";

type StepTitleProps = {
  title: string;
  subtitle?: string;
  className?: string;
};

/** Big question-style title with a short explanation under it. */
export function StepTitle({ title, subtitle, className }: StepTitleProps) {
  return (
    <View className={cn("mt-8", className)}>
      <AppText weight="bold" style={{ fontSize: 28, lineHeight: 34, letterSpacing: -0.4 }}>
        {title}
      </AppText>
      {subtitle ? (
        <AppText tone="secondary" className="mt-2" style={{ fontSize: 16, lineHeight: 23 }}>
          {subtitle}
        </AppText>
      ) : null}
    </View>
  );
}
