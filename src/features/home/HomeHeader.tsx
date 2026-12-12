import { Pressable, View } from "react-native";

import { AppText, Avatar } from "@/components/ui";

type HomeHeaderProps = {
  firstName: string;
  fullName: string;
  onAvatarPress?: () => void;
};

/** "Akwaaba, Kofi!" with a short line under it, and the profile picture on the right. */
export function HomeHeader({ firstName, fullName, onAvatarPress }: HomeHeaderProps) {
  return (
    <View className="flex-row items-center justify-between">
      <View className="flex-1 pr-4">
        <AppText weight="bold" style={{ fontSize: 28, lineHeight: 34, letterSpacing: -0.4 }}>
          Akwaaba, {firstName}!
        </AppText>
        <AppText tone="secondary" className="mt-1" style={{ fontSize: 16, lineHeight: 22 }}>
          Send money across Ghana, instantly
        </AppText>
      </View>
      <Pressable accessibilityRole="button" accessibilityLabel="Profile" onPress={onAvatarPress} hitSlop={6}>
        <Avatar name={fullName} size={56} shape="rounded" />
      </Pressable>
    </View>
  );
}
