import { router } from "expo-router";
import { View } from "react-native";

import { DemoModeBanner } from "@/components/feedback";
import { ScreenContainer } from "@/components/layout";
import { AppButton, AppText } from "@/components/ui";
import { WelcomeIllustration } from "@/features/onboarding";

/** Screen 2: Welcome. First thing a new user sees. */
export default function WelcomeScreen() {
  return (
    <ScreenContainer
      footer={
        <View className="gap-3">
          <AppButton title="Get Started" onPress={() => router.push("/phone")} />
          <AppButton
            title="I already have an account"
            variant="secondary"
            onPress={() => router.push({ pathname: "/phone", params: { mode: "login" } })}
          />
        </View>
      }
    >
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-2">
          <View className="h-8 w-8 items-center justify-center rounded-full bg-lime">
            <View className="h-3.5 w-3.5 rounded-full border-2 border-on-lime" />
          </View>
          <AppText weight="bold" style={{ fontSize: 18 }}>
            Kora Coin
          </AppText>
        </View>
        <DemoModeBanner />
      </View>

      <View className="flex-1 justify-center py-6">
        <WelcomeIllustration />
      </View>

      <AppText variant="hero" style={{ fontSize: 52, lineHeight: 50 }}>
        Send value to anyone in Ghana, instantly
      </AppText>
      <AppText tone="secondary" className="mt-3" style={{ fontSize: 16, lineHeight: 23 }}>
        Hold digital dollars, cedis and bitcoin. Send by phone number or QR code. No stress.
      </AppText>
    </ScreenContainer>
  );
}
