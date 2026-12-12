import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";

import { colors } from "@/theme";
import { cn } from "@/utils/cn";

import { AppText } from "../ui/AppText";
import type { IconName } from "../ui/IconButton";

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
      <View className="h-14 w-14 items-center justify-center rounded-full bg-mint">
        <Ionicons name={icon} size={24} color={colors.forest} />
      </View>
      <AppText weight="semibold" className="mt-4">
        {title}
      </AppText>
      {message ? (
        <AppText variant="small" tone="body" className="mt-1 text-center">
          {message}
        </AppText>
      ) : null}
    </View>
  );
}
