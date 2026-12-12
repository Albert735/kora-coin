import { View } from "react-native";

import { ScreenContainer, ScreenHeader } from "@/components/layout";
import { AppText, Avatar, Card } from "@/components/ui";
import { AppearanceCard, ResetDemoCard } from "@/features/profile";
import { useWallet } from "@/hooks/useWallet";

/** Profile. Appearance and Reset demo work now; security, notifications and help come next. */
export default function ProfileScreen() {
  const { user } = useWallet();
  const fullName = `${user.firstName} ${user.lastName}`;

  return (
    <ScreenContainer hasTabBar>
      <ScreenHeader eyebrow="Your" title="Profile" />

      <Card className="mt-5 flex-row items-center gap-4">
        <Avatar name={fullName} size={56} />
        <View className="flex-1">
          <AppText weight="semibold" style={{ fontSize: 18, lineHeight: 24 }}>
            {fullName}
          </AppText>
          <AppText variant="small" tone="secondary">
            {user.phone}
          </AppText>
          <AppText variant="small" tone="success" className="mt-0.5">
            Identity verified
          </AppText>
        </View>
      </Card>

      <View className="mt-3 gap-3">
        <AppearanceCard />
        <ResetDemoCard />
      </View>
    </ScreenContainer>
  );
}
