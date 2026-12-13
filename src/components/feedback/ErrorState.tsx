import { Pressable, View } from "react-native";

import { useTheme } from "@/theme";
import { cn } from "@/utils/cn";

import { AppText } from "../ui/AppText";
import { IconCircle } from "../ui/IconButton";

type ErrorStateProps = {
  title?: string;
  /** Extra line under the title. */
  message?: string;
  onRetry?: () => void;
  /** Link text. Default "Try again". */
  actionLabel?: string;
  className?: string;
};

/** Shown when something fails to load, with a "Try again" link. */
export function ErrorState({ title = "Something went wrong", message, onRetry, actionLabel = "Try again", className }: ErrorStateProps) {
  const { colors } = useTheme();
  return (
    <View className={cn("items-center py-8", className)}>
      <IconCircle icon="warning-outline" size={56} color={colors.error} />
      <AppText weight="medium" className="mt-4">
        {title}
      </AppText>
      {message ? (
        <AppText variant="small" tone="secondary" className="mt-1 text-center">
          {message}
        </AppText>
      ) : null}
      {onRetry ? (
        <Pressable accessibilityRole="button" onPress={onRetry} className="mt-2 px-4 py-2">
          <AppText tone="accent" weight="medium">
            {actionLabel}
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}
