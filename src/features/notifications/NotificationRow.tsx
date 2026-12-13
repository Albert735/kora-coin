import { Pressable, View } from "react-native";

import { AppText, IconCircle, type IconName } from "@/components/ui";
import { useTheme } from "@/theme";
import type { AppNotification, NotificationKind } from "@/types/notification";
import { cn } from "@/utils/cn";

const ICONS: Record<NotificationKind, IconName> = {
  money: "swap-vertical-outline",
  price: "trending-up-outline",
  security: "shield-checkmark-outline",
  account: "sparkles-outline",
  news: "megaphone-outline",
};

type NotificationRowProps = {
  notification: AppNotification & { isRead: boolean };
  onPress: () => void;
  showDivider?: boolean;
};

/** Icon, title, short text and time. Unread ones have an orange square and brighter text. */
export function NotificationRow({ notification, onPress, showDivider }: NotificationRowProps) {
  const { colors } = useTheme();
  const { kind, title, body, createdAt, isRead } = notification;
  const time = createdAt.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${isRead ? "" : "Unread. "}${title}. ${body}`}
      onPress={onPress}
      className={cn("flex-row items-start gap-3 py-3.5 active:opacity-70", showDivider && "border-t border-border")}
    >
      <IconCircle icon={ICONS[kind]} size={40} color={kind === "security" ? colors.accent : undefined} />
      <View className="min-w-0 flex-1">
        <View className="flex-row items-center gap-2">
          <AppText weight="medium" tone={isRead ? "secondary" : "primary"} numberOfLines={1} className="flex-shrink">
            {title}
          </AppText>
          {isRead ? null : <View className="h-2 w-2 rounded-[2px] bg-signal" />}
        </View>
        <AppText variant="small" tone="secondary" className="mt-0.5" numberOfLines={2}>
          {body}
        </AppText>
      </View>
      <AppText variant="caption" tone="faint" className="mt-0.5">
        {time}
      </AppText>
    </Pressable>
  );
}
