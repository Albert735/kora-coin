import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, View } from "react-native";

import { NoticeBox } from "@/components/feedback";
import { ScreenContainer, StepTitle } from "@/components/layout";
import { AppButton, AppText, TextField } from "@/components/ui";
import { OnboardingHeader } from "@/features/onboarding";
import { useSession } from "@/store/SessionProvider";
import { useTheme } from "@/theme";
import { cn } from "@/utils/cn";
import { formatGhanaCard, validateGhanaCard } from "@/utils/ghanaCard";

/** Screen 9: Ghana Card number and a photo of the card (photo is simulated). */
export default function GhanaCardScreen() {
  const { colors } = useTheme();
  const session = useSession();
  const [cardNumber, setCardNumber] = useState(session.ghanaCardNumber);
  const [hasPhoto, setHasPhoto] = useState(!!session.ghanaCardNumber);
  const [submitted, setSubmitted] = useState(false);

  const error = validateGhanaCard(cardNumber);

  const onContinue = () => {
    setSubmitted(true);
    if (error || !hasPhoto) return;
    session.updateSession({ ghanaCardNumber: cardNumber });
    router.push("/selfie");
  };

  return (
    <ScreenContainer footer={<AppButton title="Continue" onPress={onContinue} />}>
      <OnboardingHeader step={3} />
      <StepTitle title="Verify your identity" subtitle="A quick check keeps your money safe. Demo only: no real data is stored." />

      <TextField
        label="Ghana Card number"
        className="mt-8"
        value={cardNumber}
        onChangeText={(text) => setCardNumber(formatGhanaCard(text))}
        placeholder="GHA-723456789-0"
        keyboardType="number-pad"
        maxLength={15}
        error={submitted ? (error ?? undefined) : undefined}
        hint="It's on the front of your card, under your photo."
      />

      <AppText variant="small" tone="secondary" className="mb-2 mt-6">
        Photo of the front of your card
      </AppText>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={hasPhoto ? "Card photo added. Tap to retake" : "Take a photo of your Ghana Card"}
        onPress={() => setHasPhoto(true)}
        className={cn(
          "h-44 items-center justify-center rounded-card border-2 bg-card",
          hasPhoto ? "border-signal" : submitted ? "border-dashed border-error" : "border-dashed border-border-strong",
        )}
      >
        {hasPhoto ? (
          <View className="items-center">
            <View className="h-14 w-14 items-center justify-center rounded-full bg-signal">
              <Ionicons name="checkmark" size={30} color={colors["on-signal"]} />
            </View>
            <AppText weight="medium" className="mt-3">
              Card photo added
            </AppText>
            <AppText variant="small" tone="secondary">
              Tap to retake
            </AppText>
          </View>
        ) : (
          <View className="items-center">
            <Ionicons name="card-outline" size={36} color={colors.accent} />
            <AppText weight="medium" className="mt-2">
              Take a photo
            </AppText>
            <AppText variant="small" tone="secondary">
              Make sure all four corners are visible
            </AppText>
          </View>
        )}
      </Pressable>
      {submitted && !hasPhoto ? (
        <AppText variant="caption" tone="error" className="ml-1 mt-1.5">
          Add a photo of your card to continue
        </AppText>
      ) : null}

      <NoticeBox tone="info" className="mt-6" message="Ghana law requires us to check your identity before you can send money." />
    </ScreenContainer>
  );
}
