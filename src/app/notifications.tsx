import { router, type Href } from "expo-router";
import { useState } from "react";
import { ScrollView, View } from "react-native";

import { EmptyState } from "@/components/feedback";
import { ScreenContainer, TopBar } from "@/components/layout";
import { AppText, Card, Chip } from "@/components/ui";
import { groupNotifications, NOTIFICATION_FILTERS, NotificationRow, type NotificationFilter } from "@/features/notifications";
import { useNotifications } from "@/hooks/useNotifications";

/** Notifications (from the Home bell): money, prices, security and account messages, grouped by day. */
export default function NotificationsScreen() {
  const { notifications, unreadCount, markRead, markAllRead } = useNotifications();
  const [filter, setFilter] = useState<NotificationFilter>("all");
  const groups = groupNotifications(notifications, filter);

  return (
    <ScreenContainer>
      <TopBar title="Notifications" />

      <View className="mt-5 flex-row items-center justify-between">
        <AppText tone="secondary">{unreadCount > 0 ? `${unreadCount} unread` : "You're all caught up"}</AppText>
        {unreadCount > 0 ? (
          <AppText tone="accent" weight="medium" onPress={markAllRead} accessibilityRole="button">
            Mark all as read
          </AppText>
        ) : null}
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-screen mt-4 flex-grow-0" contentContainerClassName="gap-2 px-screen">
        {NOTIFICATION_FILTERS.map((option) => (
          <Chip key={option.value} label={option.label} selected={filter === option.value} onPress={() => setFilter(option.value)} />
        ))}
      </ScrollView>

      {groups.length === 0 ? (
        <EmptyState
          icon="notifications-off-outline"
          title="Nothing here yet"
          message="Transfers, price moves and security notices will show up here."
          className="mt-10"
        />
      ) : (
        groups.map((group) => (
          <View key={group.label} className="mt-5">
            <AppText variant="small" tone="secondary" className="mb-2 ml-1">
              {group.label}
            </AppText>
            <Card className="py-0">
              {group.items.map((notification, index) => (
                <NotificationRow
                  key={notification.id}
                  notification={notification}
                  showDivider={index > 0}
                  onPress={() => {
                    markRead([notification.id]);
                    if (notification.link) router.push(notification.link as Href);
                  }}
                />
              ))}
            </Card>
          </View>
        ))
      )}

      <AppText variant="caption" tone="faint" className="mt-5 text-center">
        Choose what you're notified about in Profile → Notifications and display.
      </AppText>
    </ScreenContainer>
  );
}
