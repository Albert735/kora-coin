import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, View } from "react-native";

import { colors } from "@/theme";
import { cn } from "@/utils/cn";

import { AppText } from "../ui/AppText";

type ErrorStateProps = {
  title?: string;
  onRetry?: () => void;
  className?: string;
};

/** Shown when something fails to load, with a "Try again" link. */
export function ErrorState({ title = "Something went wrong", onRetry, className }: ErrorStateProps) {
  return (
    <View className={cn("items-center py-8", className)}>
      <View className="h-14 w-14 items-center justify-center rounded-full bg-error/10">
        <Ionicons name="warning-outline" size={24} color={colors.error} />
      </View>
      <AppText weight="semibold" className="mt-4">
        {title}
      </AppText>
      {onRetry ? (
        <Pressable accessibilityRole="button" onPress={onRetry} className="mt-2 px-4 py-2">
          <AppText tone="forest" weight="semibold" className="underline">
            Try again
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}
