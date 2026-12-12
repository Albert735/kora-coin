import { View } from "react-native";

import { AppText, Avatar, IconButton } from "@/components/ui";

type HomeHeaderProps = {
  fullName: string;
  onNotificationsPress?: () => void;
};

/** Avatar, "Akwaaba 👋" greeting and the notifications bell. */
export function HomeHeader({ fullName, onNotificationsPress }: HomeHeaderProps) {
  return (
    <View className="flex-row items-center">
      <Avatar name={fullName} />
      <View className="ml-3 flex-1">
        <AppText variant="caption" tone="body">
          Akwaaba 👋
        </AppText>
        <AppText weight="semibold">{fullName}</AppText>
      </View>
      <IconButton icon="notifications-outline" label="Notifications" size={44} onPress={onNotificationsPress} />
    </View>
  );
}
