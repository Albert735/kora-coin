import { View } from "react-native";

import { cn } from "@/utils/cn";

import { AppText } from "../ui/AppText";
import { IconCircle, type IconName } from "../ui/IconButton";
import { useTheme } from "@/theme";

type EmptyStateProps = {
  title: string;
  message?: string;
  icon?: IconName;
  className?: string;
};

/** Shown when a list has nothing in it yet, e.g. "No transactions yet". */
export function EmptyState({ title, message, icon = "receipt-outline", className }: EmptyStateProps) {
  const { colors } = useTheme();
  return (
    <View className={cn("items-center py-8", className)}>
      <IconCircle icon={icon} size={56} color={colors["text-secondary"]} />
      <AppText weight="medium" className="mt-4">
        {title}
      </AppText>
      {message ? (
        <AppText variant="small" tone="secondary" className="mt-1 text-center">
          {message}
        </AppText>
      ) : null}
    </View>
  );
}
