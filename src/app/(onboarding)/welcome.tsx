import { router } from "expo-router";
import { View } from "react-native";

import { ScreenContainer } from "@/components/layout";
import { AppButton, AppText } from "@/components/ui";
import { WelcomeIllustration } from "@/features/onboarding";

/** Screen 2: Welcome. The object first, then the name low on the screen and a short promise. */
export default function WelcomeScreen() {
  return (
    <ScreenContainer
      footer={
        <View className="gap-3">
          <AppButton title="Get started" onPress={() => router.push("/phone")} />
          <AppButton
            title="I already have an account"
            variant="secondary"
            onPress={() => router.push({ pathname: "/phone", params: { mode: "login" } })}
          />
        </View>
      }
    >
      <View className="flex-1 justify-center py-6">
        <WelcomeIllustration />
      </View>

      <View className="items-center pb-4">
        <View className="flex-row items-center gap-2.5">
          <View className="h-3 w-3 rounded-[3px] bg-signal" />
          <AppText weight="light" tone="accent" style={{ fontSize: 40, lineHeight: 48, letterSpacing: -0.9 }}>
            Kora Coin
          </AppText>
        </View>
        <AppText tone="secondary" className="mt-4 max-w-[290px] text-center" style={{ fontSize: 16, lineHeight: 21 }}>
          Send value to anyone in Ghana, instantly. Hold digital dollars, cedis and bitcoin in one place.
        </AppText>
      </View>
    </ScreenContainer>
  );
}
