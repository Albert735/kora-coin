import { Pressable, View } from "react-native";

import { RevealText } from "@/components/motion";
import { AppText, IconButton } from "@/components/ui";
import { MyAvatar } from "@/components/wallet";

type HomeHeaderProps = {
  fullName: string;
  /** Shows a red dot on the bell. */
  hasUnreadNotifications?: boolean;
  onAvatarPress?: () => void;
  onNotificationsPress?: () => void;
};

/** "Good morning" before noon, "Good afternoon" until 5pm, then "Good evening". */
export function greetingFor(date = new Date()) {
  const hour = date.getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

/** Round profile picture, "Good morning 👋" above the user's name, and the bell on the right. */
export function HomeHeader({ fullName, hasUnreadNotifications, onAvatarPress, onNotificationsPress }: HomeHeaderProps) {
  return (
    <View className="flex-row items-center">
      <Pressable accessibilityRole="button" accessibilityLabel="Profile" onPress={onAvatarPress} hitSlop={6}>
        <MyAvatar size={52} />
      </Pressable>

      <View className="ml-3 flex-1">
        <AppText tone="secondary" style={{ fontSize: 15, lineHeight: 20 }}>
          {greetingFor()} 👋
        </AppText>
        <RevealText weight="medium" by="word" lineHeight={26} delay={150} style={{ fontSize: 20, lineHeight: 26 }}>
          {fullName}
        </RevealText>
      </View>

      <View>
        <IconButton icon="notifications-outline" label="Notifications" size={48} onPress={onNotificationsPress} />
        {hasUnreadNotifications ? (
          <View pointerEvents="none" className="absolute right-3 top-3 h-2 w-2 rounded-[2px] bg-signal" />
        ) : null}
      </View>
    </View>
  );
}
