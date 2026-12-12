import { View } from "react-native";

import { EmptyState } from "@/components/feedback";
import { ScreenContainer, ScreenHeader } from "@/components/layout";
import { AppearanceCard } from "@/features/profile";

/** Profile. Appearance works now; the rest of the screen comes from the design next. */
export default function ProfileScreen() {
  return (
    <ScreenContainer hasTabBar>
      <ScreenHeader eyebrow="Your" title="Profile" />
      <View className="mt-5">
        <AppearanceCard />
      </View>
      <EmptyState icon="person-outline" title="More settings coming soon" message="Security, notifications and help are next." />
    </ScreenContainer>
  );
}
