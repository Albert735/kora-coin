import { View } from "react-native";

import { cn } from "@/utils/cn";

import { Appear } from "../motion/Appear";
import { RevealText } from "../motion/RevealText";
import { AppText } from "../ui/AppText";

type StepTitleProps = {
  title: string;
  subtitle?: string;
  className?: string;
};

/** Large light question-style title (words slide up into view) with a short explanation under it. */
export function StepTitle({ title, subtitle, className }: StepTitleProps) {
  return (
    <View className={cn("mt-8", className)}>
      <RevealText key={title} weight="light" lineHeight={38} style={{ fontSize: 32, lineHeight: 38, letterSpacing: -0.8 }}>
        {title}
      </RevealText>
      {subtitle ? (
        <Appear key={subtitle} delay={250} distance={8}>
          <AppText tone="secondary" className="mt-2" style={{ fontSize: 15, lineHeight: 21 }}>
            {subtitle}
          </AppText>
        </Appear>
      ) : null}
    </View>
  );
}
