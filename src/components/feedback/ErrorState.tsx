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
      <View className="h-16 w-16 items-center justify-center rounded-full bg-error/15">
        <Ionicons name="warning" size={26} color={colors.error} />
      </View>
      <AppText className="mt-4 font-bold">{title}</AppText>
      {onRetry ? (
        <Pressable accessibilityRole="button" onPress={onRetry} className="mt-2 px-4 py-2">
          <AppText tone="accent" className="font-bold">
            Try again
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}
