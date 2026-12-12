import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, View } from "react-native";

import { NoticeBox } from "@/components/feedback";
import { ScreenContainer } from "@/components/layout";
import { AppText, CodeBoxes, NumberPad } from "@/components/ui";
import { OnboardingHeader, StepTitle } from "@/features/onboarding";
import { useCountdown } from "@/hooks/useCountdown";
import { useSession } from "@/store/SessionProvider";
import { formatInternationalPhone } from "@/utils/phone";

const CODE_LENGTH = 6;
/** Demo rule: any 6 digits work except this one, so the error state can be shown. */
const WRONG_CODE = "000000";

/** Screen 4: verification code. Checks automatically when the 6th digit is typed. */
export default function VerifyCodeScreen() {
  const { mode } = useLocalSearchParams<{ mode?: string }>();
  const isLogin = mode === "login";
  const { phone, logInAsDemoUser } = useSession();
  const { remaining, isDone, restart } = useCountdown(30);
  const [code, setCode] = useState("");
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (code.length < CODE_LENGTH) return;
    const timer = setTimeout(() => {
      if (code === WRONG_CODE) {
        setHasError(true);
        setCode("");
        return;
      }
      // Clear the code so this can't run again when the screen re-renders later.
      setCode("");
      if (isLogin) logInAsDemoUser(phone);
      else router.push("/create-pin");
    }, 250);
    return () => clearTimeout(timer);
  }, [code, isLogin, phone, logInAsDemoUser]);

  const onKeyPress = (key: string) => {
    setHasError(false);
    if (key === "back") setCode((c) => c.slice(0, -1));
    else if (code.length < CODE_LENGTH) setCode((c) => c + key);
  };

  return (
    <ScreenContainer scrollable={false}>
      <OnboardingHeader step={isLogin ? undefined : 1} />
      <StepTitle title="Enter the code" subtitle={`Sent by SMS to ${formatInternationalPhone(phone)}`} className="mt-6" />

      <CodeBoxes value={code} length={CODE_LENGTH} hasError={hasError} className="mt-8" />
      <View className="mt-4 min-h-6 flex-row items-center justify-between">
        {hasError ? (
          <AppText variant="small" tone="error">
            That code didn't work. Try again.
          </AppText>
        ) : (
          <AppText variant="small" tone="secondary">
            Demo: any 6 digits work
          </AppText>
        )}
        {isDone ? (
          <Pressable accessibilityRole="button" onPress={restart} hitSlop={8}>
            <AppText variant="small" tone="accent" weight="semibold">
              Resend code
            </AppText>
          </Pressable>
        ) : (
          <AppText variant="small" tone="secondary" numeric>
            Resend in 00:{String(remaining).padStart(2, "0")}
          </AppText>
        )}
      </View>

      <View className="flex-1 justify-end pb-2">
        {isLogin ? null : <NoticeBox tone="info" message="Never share this code. Kora Coin staff will never ask for it." className="mb-4" />}
        <NumberPad onKeyPress={onKeyPress} />
      </View>
    </ScreenContainer>
  );
}
