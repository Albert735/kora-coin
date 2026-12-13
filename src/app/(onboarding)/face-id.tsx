import { router } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";

import { ScreenContainer, StepTitle } from "@/components/layout";
import { PopIn } from "@/components/motion";
import { AppButton, AppText, IconCircle } from "@/components/ui";
import { OnboardingHeader } from "@/features/onboarding";
import { askForBiometrics, getBiometricLabel } from "@/services/biometrics";
import { useSettings } from "@/store/SettingsProvider";
import { useTheme } from "@/theme";

const NEXT = "/your-details" as const;

/**
 * Screen 7: offer Face ID / fingerprint unlock right after the PIN is set.
 * Phones without it set up (and the web) skip straight to the next step.
 */
export default function FaceIdScreen() {
  const { updateSettings } = useSettings();
  const { colors } = useTheme();
  // undefined = still checking, null = nothing on this phone.
  const [label, setLabel] = useState<string | null | undefined>(undefined);
  const [isAsking, setIsAsking] = useState(false);

  useEffect(() => {
    getBiometricLabel().then((value) => {
      if (value) setLabel(value);
      else router.replace(NEXT);
    });
  }, []);

  if (!label) return <ScreenContainer scrollable={false}>{null}</ScreenContainer>;

  const turnOn = async () => {
    setIsAsking(true);
    const passed = await askForBiometrics(`Turn on ${label} for Kora Coin`);
    setIsAsking(false);
    if (passed) updateSettings({ biometricUnlock: true });
    router.push(NEXT);
  };

  return (
    <ScreenContainer
      scrollable={false}
      footer={
        <View className="gap-2">
          <AppButton title={`Turn on ${label}`} icon="scan-outline" loading={isAsking} onPress={turnOn} />
          <AppButton title="Not now" variant="ghost" onPress={() => router.push(NEXT)} />
        </View>
      }
    >
      <OnboardingHeader step={2} />
      <StepTitle
        title={`Unlock with ${label}?`}
        subtitle="Open Kora Coin with a glance instead of typing your PIN. Your PIN still confirms every transfer."
        className="mt-6"
      />

      <View className="flex-1 items-center justify-center">
        <PopIn from={0.4} delay={150}>
          <IconCircle icon="scan-outline" size={120} className="border border-signal bg-signal-soft" color={colors.accent} />
        </PopIn>
        <AppText variant="small" tone="secondary" className="mt-6 text-center">
          You can change this any time in Profile → Security.
        </AppText>
      </View>
    </ScreenContainer>
  );
}
