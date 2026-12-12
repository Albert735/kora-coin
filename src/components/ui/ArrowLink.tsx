import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, View } from "react-native";

import { useTheme } from "@/theme";
import { cn } from "@/utils/cn";

import { AppText } from "./AppText";

type ArrowLinkProps = {
  label: string;
  onPress?: () => void;
  className?: string;
};

/** Text action led by a small outlined arrow capsule, in signal orange: "→ See all". */
export function ArrowLink({ label, onPress, className }: ArrowLinkProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="link"
      onPress={onPress}
      hitSlop={10}
      className={cn("flex-row items-center gap-2.5 active:opacity-60", className)}
    >
      <View className="h-[15px] w-6 items-center justify-center rounded-full border border-accent">
        <Ionicons name="arrow-forward" size={9} color={colors.accent} />
      </View>
      <AppText variant="small" tone="accent">
        {label}
      </AppText>
    </Pressable>
  );
}
