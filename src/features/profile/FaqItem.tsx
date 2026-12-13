import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { Pressable, View } from "react-native";

import { AppText } from "@/components/ui";
import { useTheme } from "@/theme";
import { cn } from "@/utils/cn";

type FaqItemProps = {
  question: string;
  answer: string;
  showDivider?: boolean;
};

/** A question that opens to show its answer. */
export function FaqItem({ question, answer, showDivider }: FaqItemProps) {
  const { colors } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  return (
    <View className={cn("py-3.5", showDivider && "border-t border-border")}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: isOpen }}
        onPress={() => setIsOpen((v) => !v)}
        className="flex-row items-center gap-3 active:opacity-70"
      >
        <AppText weight="medium" className="flex-1">
          {question}
        </AppText>
        <Ionicons name={isOpen ? "remove" : "add"} size={20} color={colors["text-secondary"]} />
      </Pressable>
      {isOpen ? (
        <AppText variant="small" tone="secondary" className="mt-2 pr-8" style={{ lineHeight: 19 }}>
          {answer}
        </AppText>
      ) : null}
    </View>
  );
}
