import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";

import { ScreenContainer, StepTitle } from "@/components/layout";
import { AppText, NumberPad, PinDots } from "@/components/ui";
import { OnboardingHeader } from "@/features/onboarding";
import { useSession } from "@/store/SessionProvider";
import { PIN_LENGTH } from "@/utils/pin";

/** Screen 6: type the PIN again. Saved to the phone's secure storage when both match, then Face ID is offered. */
export default function ConfirmPinScreen() {
  const { pin: firstPin } = useLocalSearchParams<{ pin: string }>();
  const { savePin } = useSession();
  const [pin, setPin] = useState("");
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (pin.length < PIN_LENGTH) return;
    const timer = setTimeout(async () => {
      if (pin !== firstPin) {
        setHasError(true);
        setPin("");
        return;
      }
      setPin("");
      await savePin(pin);
      router.push("/face-id");
    }, 200);
    return () => clearTimeout(timer);
  }, [pin, firstPin, savePin]);

  const onKeyPress = (key: string) => {
    setHasError(false);
    if (key === "back") setPin((p) => p.slice(0, -1));
    else if (pin.length < PIN_LENGTH) setPin((p) => p + key);
  };

  return (
    <ScreenContainer scrollable={false}>
      <OnboardingHeader step={2} />
      <StepTitle title="Confirm your PIN" subtitle="Enter the same 4 digits again." className="mt-6" />

      <View className="flex-1 items-center justify-center">
        <PinDots filled={pin.length} length={PIN_LENGTH} hasError={hasError} />
        <AppText variant="small" tone={hasError ? "error" : "secondary"} className="mt-5 text-center">
          {hasError ? "PINs don't match. Try again." : "Don't share your PIN with anyone."}
        </AppText>
      </View>

      <NumberPad onKeyPress={onKeyPress} className="pb-2" />
    </ScreenContainer>
  );
}
