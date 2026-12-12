import { Pressable, View } from "react-native";

import { useTheme } from "@/theme";
import { cn } from "@/utils/cn";

import { AppText } from "../ui/AppText";
import { IconCircle } from "../ui/IconButton";

type ErrorStateProps = {
  title?: string;
  onRetry?: () => void;
  className?: string;
};

/** Shown when something fails to load, with a "Try again" link. */
export function ErrorState({ title = "Something went wrong", onRetry, className }: ErrorStateProps) {
  const { colors } = useTheme();
  return (
    <View className={cn("items-center py-8", className)}>
      <IconCircle icon="warning-outline" size={56} color={colors.error} />
      <AppText weight="semibold" className="mt-4">
        {title}
      </AppText>
      {onRetry ? (
        <Pressable accessibilityRole="button" onPress={onRetry} className="mt-2 px-4 py-2">
          <AppText tone="accent" weight="semibold">
            Try again
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}
