import { View } from "react-native";

import { DemoModeBanner } from "@/components/feedback";
import { ScreenContainer } from "@/components/layout";
import { AppButton, AppText, Card } from "@/components/ui";

/** Temporary start screen. Replaced by the Splash/Welcome flow later. */
export default function StartScreen() {
  return (
    <ScreenContainer scrollable={false} className="justify-center">
      <AppText variant="title">Kora Coin</AppText>
      <AppText variant="small" className="mt-2">
        Folder structure and base components are ready.
      </AppText>

      <Card className="mt-8">
        <AppText variant="caption">Component check</AppText>
        <AppText variant="heading" className="mt-1">
          Card, AppText, AppButton
        </AppText>
      </Card>

      <View className="mt-6 gap-3">
        <AppButton title="Primary button" />
        <AppButton title="Secondary button" variant="secondary" />
      </View>

      <DemoModeBanner className="mt-6" />
    </ScreenContainer>
  );
}
