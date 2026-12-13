import { useCallback, useEffect, useState } from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AppButton, AppText, NumberPad, PinDots } from "@/components/ui";
import { MyAvatar } from "@/components/wallet";
import { askForBiometrics } from "@/services/biometrics";
import { useSession } from "@/store/SessionProvider";
import { PIN_LENGTH } from "@/utils/pin";

const MAX_TRIES = 5;
const WAIT_SECONDS = 30;

type LockScreenProps = {
  name: string;
  /** "Face ID" / "Fingerprint" when the person turned it on and the phone has it. */
  biometricLabel: string | null;
  onUnlock: () => void;
};

/** Covers the app until the PIN (or Face ID / fingerprint) is given. After 5 wrong PINs it waits 30 seconds. */
export function LockScreen({ name, biometricLabel, onUnlock }: LockScreenProps) {
  const { checkPin } = useSession();
  const [pin, setPin] = useState("");
  const [wrongTries, setWrongTries] = useState(0);
  const [waitLeft, setWaitLeft] = useState(0);
  const [hasError, setHasError] = useState(false);

  const tryBiometrics = useCallback(async () => {
    if (biometricLabel && (await askForBiometrics("Unlock Kora Coin"))) onUnlock();
  }, [biometricLabel, onUnlock]);

  // Offer Face ID / fingerprint straight away.
  useEffect(() => {
    tryBiometrics();
  }, [tryBiometrics]);

  useEffect(() => {
    if (waitLeft <= 0) return;
    const timer = setTimeout(() => setWaitLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [waitLeft]);

  useEffect(() => {
    if (pin.length < PIN_LENGTH) return;
    const timer = setTimeout(async () => {
      if (await checkPin(pin)) {
        onUnlock();
        return;
      }
      const tries = wrongTries + 1;
      setWrongTries(tries);
      setHasError(true);
      setPin("");
      if (tries >= MAX_TRIES) {
        setWrongTries(0);
        setWaitLeft(WAIT_SECONDS);
      }
    }, 150);
    return () => clearTimeout(timer);
  }, [pin, checkPin, onUnlock, wrongTries]);

  const onKeyPress = (key: string) => {
    if (waitLeft > 0) return;
    setHasError(false);
    if (key === "back") setPin((p) => p.slice(0, -1));
    else if (pin.length < PIN_LENGTH) setPin((p) => p + key);
  };

  const triesLeft = MAX_TRIES - wrongTries;
  const message =
    waitLeft > 0
      ? `Too many wrong PINs. Try again in ${waitLeft}s.`
      : hasError
        ? `Wrong PIN. ${triesLeft} ${triesLeft === 1 ? "try" : "tries"} left.`
        : "Enter your PIN to unlock";

  return (
    <SafeAreaView className="absolute inset-0 bg-background px-screen" edges={["top", "bottom"]}>
      <View className="flex-1 items-center justify-center">
        <MyAvatar size={64} />
        <AppText variant="heading" className="mt-4">
          Welcome back, {name.split(" ")[0]}
        </AppText>
        <View className="mt-8">
          <PinDots filled={pin.length} length={PIN_LENGTH} hasError={hasError || waitLeft > 0} />
        </View>
        <AppText variant="small" tone={hasError || waitLeft > 0 ? "error" : "secondary"} className="mt-5 text-center">
          {message}
        </AppText>
      </View>
      <NumberPad onKeyPress={onKeyPress} />
      {biometricLabel ? (
        <AppButton title={`Use ${biometricLabel}`} variant="ghost" className="mb-2 mt-1" onPress={tryBiometrics} />
      ) : (
        <View className="h-4" />
      )}
    </SafeAreaView>
  );
}
