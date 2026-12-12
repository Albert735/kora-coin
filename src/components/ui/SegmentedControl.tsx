import { Pressable, View } from "react-native";

import { cn } from "@/utils/cn";

import { AppText } from "./AppText";

type Option<T extends string> = { value: T; label: string };

type SegmentedControlProps<T extends string> = {
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
};

/** Two or three tabs in a pill; the selected one is lime. e.g. "Kora Coin | Mobile Money". */
export function SegmentedControl<T extends string>({ options, value, onChange, className }: SegmentedControlProps<T>) {
  return (
    <View className={cn("flex-row rounded-full border border-border-strong bg-card p-1", className)}>
      {options.map((option) => {
        const isSelected = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="tab"
            accessibilityState={{ selected: isSelected }}
            onPress={() => onChange(option.value)}
            className={cn("h-11 flex-1 items-center justify-center rounded-full", isSelected && "bg-lime")}
          >
            <AppText weight="semibold" tone={isSelected ? "on-lime" : "secondary"}>
              {option.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}
