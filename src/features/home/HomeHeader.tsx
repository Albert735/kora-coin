import { Pressable, View } from "react-native";

import { AppText, Avatar, IconButton } from "@/components/ui";

type HomeHeaderProps = {
  fullName: string;
  /** Shows a red dot on the bell. */
  hasUnreadNotifications?: boolean;
  onAvatarPress?: () => void;
  onNotificationsPress?: () => void;
};

/** Round profile picture, "Akwaaba 👋" above the user's name, and the bell on the right. */
export function HomeHeader({ fullName, hasUnreadNotifications, onAvatarPress, onNotificationsPress }: HomeHeaderProps) {
  return (
    <View className="flex-row items-center">
      <Pressable accessibilityRole="button" accessibilityLabel="Profile" onPress={onAvatarPress} hitSlop={6}>
        <Avatar name={fullName} size={52} />
      </Pressable>

      <View className="ml-3 flex-1">
        <AppText tone="secondary" style={{ fontSize: 15, lineHeight: 20 }}>
          Akwaaba 👋
        </AppText>
        <AppText weight="semibold" numberOfLines={1} style={{ fontSize: 20, lineHeight: 26 }}>
          {fullName}
        </AppText>
      </View>

      <View>
        <IconButton icon="notifications-outline" label="Notifications" size={48} onPress={onNotificationsPress} />
        {hasUnreadNotifications ? (
          <View
            pointerEvents="none"
            className="absolute right-2.5 top-2.5 h-2.5 w-2.5 rounded-full border border-card bg-error"
          />
        ) : null}
      </View>
    </View>
  );
}
