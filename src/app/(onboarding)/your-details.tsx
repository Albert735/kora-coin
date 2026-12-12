import { router } from "expo-router";
import { useState } from "react";
import { View } from "react-native";

import { ScreenContainer } from "@/components/layout";
import { AppButton, TextField } from "@/components/ui";
import { OnboardingHeader, StepTitle } from "@/features/onboarding";
import { useSession } from "@/store/SessionProvider";

/** Screen 8: legal name, as printed on the Ghana Card. */
export default function YourDetailsScreen() {
  const session = useSession();
  const [firstName, setFirstName] = useState(session.firstName);
  const [lastName, setLastName] = useState(session.lastName);
  const [submitted, setSubmitted] = useState(false);

  const firstError = firstName.trim().length < 2 ? "Enter your first name" : null;
  const lastError = lastName.trim().length < 2 ? "Enter your surname" : null;

  const onContinue = () => {
    setSubmitted(true);
    if (firstError || lastError) return;
    session.updateSession({ firstName: firstName.trim(), lastName: lastName.trim() });
    router.push("/ghana-card");
  };

  return (
    <ScreenContainer footer={<AppButton title="Continue" onPress={onContinue} />}>
      <OnboardingHeader step={3} />
      <StepTitle title="What's your name?" subtitle="Use your legal name, exactly as it appears on your Ghana Card." />

      <View className="mt-8 gap-5">
        <TextField
          label="First name"
          value={firstName}
          onChangeText={setFirstName}
          placeholder="Kofi"
          autoCapitalize="words"
          textContentType="givenName"
          autoComplete="given-name"
          autoFocus
          returnKeyType="next"
          error={submitted ? (firstError ?? undefined) : undefined}
        />
        <TextField
          label="Surname"
          value={lastName}
          onChangeText={setLastName}
          placeholder="Asante"
          autoCapitalize="words"
          textContentType="familyName"
          autoComplete="family-name"
          returnKeyType="done"
          onSubmitEditing={onContinue}
          error={submitted ? (lastError ?? undefined) : undefined}
        />
      </View>
    </ScreenContainer>
  );
}
