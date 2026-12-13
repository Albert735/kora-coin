import { router } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";

import { ScreenContainer, StepTitle } from "@/components/layout";
import { AppText, NumberPad, PinDots } from "@/components/ui";
import { OnboardingHeader } from "@/features/onboarding";
import { PIN_LENGTH, validatePinStrength } from "@/utils/pin";

/** Screen 5: create a 4-digit PIN. Easy PINs (1234, 0000) are rejected. */
export default function CreatePinScreen() {
  const [pin, setPin] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (pin.length < PIN_LENGTH) return;
    const timer = setTimeout(() => {
      const problem = validatePinStrength(pin);
      if (problem) {
        setError(problem);
        setPin("");
        return;
      }
      router.push({ pathname: "/confirm-pin", params: { pin } });
      setPin("");
    }, 200);
    return () => clearTimeout(timer);
  }, [pin]);

  const onKeyPress = (key: string) => {
    setError(null);
    if (key === "back") setPin((p) => p.slice(0, -1));
    else if (pin.length < PIN_LENGTH) setPin((p) => p + key);
  };

  return (
    <ScreenContainer scrollable={false}>
      <OnboardingHeader step={2} />
      <StepTitle title="Create your PIN" subtitle="You'll use it to unlock the app and confirm every transfer." className="mt-6" />

      <View className="flex-1 items-center justify-center">
        <PinDots filled={pin.length} length={PIN_LENGTH} hasError={!!error} />
        <AppText variant="small" tone={error ? "error" : "secondary"} className="mt-5 text-center">
          {error ?? "Choose 4 digits that aren't easy to guess."}
        </AppText>
      </View>

      <NumberPad onKeyPress={onKeyPress} className="pb-2" />
    </ScreenContainer>
  );
}
