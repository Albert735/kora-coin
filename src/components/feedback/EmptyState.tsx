import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";

import { colors } from "@/theme";
import { cn } from "@/utils/cn";

import type { IconName } from "../ui/IconButton";
import { AppText } from "../ui/AppText";

type EmptyStateProps = {
  title: string;
  message?: string;
  icon?: IconName;
  className?: string;
};

/** Shown when a list has nothing in it yet, e.g. "No transactions yet". */
export function EmptyState({ title, message, icon = "receipt-outline", className }: EmptyStateProps) {
  return (
    <View className={cn("items-center py-8", className)}>
      <View className="h-16 w-16 items-center justify-center rounded-full border border-border bg-surface">
        <Ionicons name={icon} size={26} color={colors.primary} />
      </View>
      <AppText className="mt-4 font-bold">{title}</AppText>
      {message ? (
        <AppText variant="caption" tone="muted" className="mt-1 text-center">
          {message}
        </AppText>
      ) : null}
    </View>
  );
}
