import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";

import { ScreenContainer } from "@/components/layout";
import { AppButton, AppText } from "@/components/ui";
import { PhoneNumberField } from "@/components/wallet";
import { OnboardingHeader, StepTitle } from "@/features/onboarding";
import { useSession } from "@/store/SessionProvider";
import { validateGhanaPhone } from "@/utils/phone";

/** Screen 3: phone number. Used for both Get Started and Log In (mode=login). */
export default function PhoneScreen() {
  const { mode } = useLocalSearchParams<{ mode?: string }>();
  const isLogin = mode === "login";
  const { updateSession } = useSession();
  const [phone, setPhone] = useState("");
  const [showError, setShowError] = useState(false);

  const error = validateGhanaPhone(phone);

  const onContinue = () => {
    if (error) {
      setShowError(true);
      return;
    }
    updateSession({ phone });
    router.push({ pathname: "/verify-code", params: isLogin ? { mode: "login" } : {} });
  };

  return (
    <ScreenContainer
      footer={
        <>
          <AppButton title="Send code" onPress={onContinue} disabled={phone.length < 9} />
          <AppText variant="caption" tone="faint" className="mt-3 text-center">
            By continuing you agree to our Terms and Privacy Policy.
          </AppText>
        </>
      }
    >
      <OnboardingHeader step={isLogin ? undefined : 1} />
      <StepTitle
        title={isLogin ? "Welcome back" : "What's your phone number?"}
        subtitle="We'll send a 6-digit code to check it's you."
      />
      <PhoneNumberField
        className="mt-8"
        autoFocus
        hint="Use the number registered with your Mobile Money wallet."
        value={phone}
        onChange={(value) => {
          setPhone(value);
          setShowError(false);
        }}
        error={showError ? error : null}
        onSubmit={onContinue}
      />
    </ScreenContainer>
  );
}
