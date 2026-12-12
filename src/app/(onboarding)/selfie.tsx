import { router } from "expo-router";
import { useCallback, useState } from "react";
import { View } from "react-native";

import { ScreenContainer } from "@/components/layout";
import { AppButton } from "@/components/ui";
import { OnboardingHeader, SelfieCapture, StepTitle } from "@/features/onboarding";
import { useSession } from "@/store/SessionProvider";

/** Screen 10: selfie, matched against the Ghana Card photo. Submitting sends the details for review. */
export default function SelfieScreen() {
  const { updateSession } = useSession();
  const [hasSelfie, setHasSelfie] = useState(false);
  const onCaptured = useCallback(() => setHasSelfie(true), []);

  const onSubmit = () => {
    updateSession({ kycStatus: "pending" });
    router.replace("/verification-status");
  };

  return (
    <ScreenContainer footer={<AppButton title="Submit for verification" onPress={onSubmit} disabled={!hasSelfie} />}>
      <OnboardingHeader step={3} />
      <StepTitle title="Take a selfie" subtitle="We'll match it with the photo on your Ghana Card." />
      <View className="flex-1 justify-center py-8">
        <SelfieCapture isDone={hasSelfie} onCaptured={onCaptured} />
      </View>
    </ScreenContainer>
  );
}
