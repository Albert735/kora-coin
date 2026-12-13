import { router } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";

import { ScreenContainer, StepTitle, TopBar } from "@/components/layout";
import { AppButton, AppText, NumberPad, PinDots } from "@/components/ui";
import { SuccessBadge } from "@/features/send";
import { useNotificationsStore } from "@/store/NotificationsProvider";
import { useSession } from "@/store/SessionProvider";
import { PIN_LENGTH, validatePinStrength } from "@/utils/pin";

type Step = "current" | "new" | "confirm" | "done";

const MAX_TRIES = 3;

const COPY: Record<Exclude<Step, "done">, { title: string; subtitle: string }> = {
  current: { title: "Enter your current PIN", subtitle: "To make sure it's you." },
  new: { title: "Choose a new PIN", subtitle: "4 digits that aren't easy to guess." },
  confirm: { title: "Confirm your new PIN", subtitle: "Enter the same 4 digits again." },
};

/** Change PIN: current PIN → new PIN → confirm. Log In demo users (no PIN yet) skip the first step. */
export default function ChangePinScreen() {
  const { hasPin, checkPin, savePin } = useSession();
  const { notify } = useNotificationsStore();
  // Remember whether this is a change or a first PIN (hasPin flips to true once saved).
  const [hadPin] = useState(hasPin);
  const [step, setStep] = useState<Step>(hasPin ? "current" : "new");
  const [pin, setPin] = useState("");
  const [currentPin, setCurrentPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [wrongTries, setWrongTries] = useState(0);
  const isBlocked = wrongTries >= MAX_TRIES;

  useEffect(() => {
    if (pin.length < PIN_LENGTH) return;
    const entered = pin;
    const timer = setTimeout(async () => {
      setPin("");
      if (step === "current") {
        if (await checkPin(entered)) {
          setCurrentPin(entered);
          setStep("new");
          return;
        }
        const tries = wrongTries + 1;
        setWrongTries(tries);
        setError(tries >= MAX_TRIES ? "Too many wrong tries. Try again later." : `Wrong PIN. ${MAX_TRIES - tries} left.`);
        return;
      }
      if (step === "new") {
        const problem = validatePinStrength(entered) ?? (entered === currentPin ? "Choose a different PIN from your current one" : null);
        if (problem) return setError(problem);
        setNewPin(entered);
        setStep("confirm");
        return;
      }
      if (step === "confirm") {
        if (entered !== newPin) {
          setError("PINs don't match. Choose your new PIN again.");
          setNewPin("");
          setStep("new");
          return;
        }
        await savePin(entered);
        notify({
          kind: "security",
          title: hadPin ? "Your PIN was changed" : "PIN created",
          body: "If this wasn't you, contact support straight away.",
          link: { pathname: "/settings/security" },
        });
        setStep("done");
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [pin, step, checkPin, savePin, wrongTries, currentPin, newPin, notify, hadPin]);

  const onKeyPress = (key: string) => {
    if (isBlocked) return;
    setError(null);
    if (key === "back") setPin((p) => p.slice(0, -1));
    else if (pin.length < PIN_LENGTH) setPin((p) => p + key);
  };

  if (step === "done") {
    return (
      <ScreenContainer scrollable={false} footer={<AppButton title="Done" onPress={() => router.back()} />}>
        <View className="flex-1 items-center justify-center">
          <SuccessBadge />
          <AppText variant="heading" className="mt-6">
            {hadPin ? "PIN changed" : "PIN created"}
          </AppText>
          <AppText tone="secondary" className="mt-2 text-center">
            Use your new PIN to unlock the app and confirm transfers.
          </AppText>
        </View>
      </ScreenContainer>
    );
  }

  const copy = step === "new" && !hadPin ? { title: "Create a PIN", subtitle: COPY.new.subtitle } : COPY[step];

  return (
    <ScreenContainer scrollable={false}>
      <TopBar title={hadPin ? "Change PIN" : "Create PIN"} />
      <StepTitle title={copy.title} subtitle={copy.subtitle} className="mt-6" />

      <View className="flex-1 items-center justify-center">
        <PinDots filled={pin.length} length={PIN_LENGTH} hasError={!!error} />
        <AppText variant="small" tone={error ? "error" : "secondary"} className="mt-5 text-center">
          {error ?? (step === "current" ? "Forgot it? See Help and support." : "Don't share your PIN with anyone.")}
        </AppText>
      </View>

      <NumberPad onKeyPress={onKeyPress} className="pb-2" />
    </ScreenContainer>
  );
}
