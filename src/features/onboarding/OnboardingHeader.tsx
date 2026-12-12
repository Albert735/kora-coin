import { router } from "expo-router";
import { View } from "react-native";

import { AppText, IconButton, ProgressBar } from "@/components/ui";

export const ONBOARDING_STEPS = ["Phone", "Security", "Identity", "Done"] as const;

type OnboardingHeaderProps = {
  /** 1-based step number, matching ONBOARDING_STEPS. Leave out to hide the progress bar (e.g. Log In). */
  step?: number;
  /** Hide the back button (e.g. on the status screen). */
  canGoBack?: boolean;
};

/** Back button, "Step 2 of 4 · Security" and a progress bar. */
export function OnboardingHeader({ step, canGoBack = true }: OnboardingHeaderProps) {
  const total = ONBOARDING_STEPS.length;

  return (
    <View>
      <View className="h-12 flex-row items-center justify-between">
        {canGoBack ? (
          <IconButton icon="chevron-back" label="Back" onPress={() => (router.canGoBack() ? router.back() : null)} />
        ) : (
          <View />
        )}
        {step ? (
          <AppText variant="small" tone="secondary">
            Step {step} of {total} · {ONBOARDING_STEPS[step - 1]}
          </AppText>
        ) : null}
      </View>
      {step ? <ProgressBar progress={step / total} className="mt-4" /> : null}
    </View>
  );
}
