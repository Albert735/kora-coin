import { Pressable, View } from "react-native";

import { cn } from "@/utils/cn";

type ToggleProps = {
  value: boolean;
  onChange: (value: boolean) => void;
  /** Read out by screen readers. */
  label: string;
  disabled?: boolean;
};

/** On/off switch. Orange when on, quiet grey when off. Looks the same on iOS, Android and web. */
export function Toggle({ value, onChange, label, disabled }: ToggleProps) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value, disabled }}
      disabled={disabled}
      hitSlop={8}
      onPress={() => onChange(!value)}
      className={cn(
        "h-[30px] w-[50px] justify-center rounded-full border px-[3px]",
        value ? "border-signal bg-signal" : "border-border-strong bg-card-raised",
        disabled && "opacity-40",
      )}
    >
      <View className={cn("h-[22px] w-[22px] rounded-full", value ? "self-end bg-on-signal" : "self-start bg-text-secondary")} />
    </Pressable>
  );
}
