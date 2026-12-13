import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

import { AppText, BottomSheet, NumberPad, PinDots } from "@/components/ui";
import { useSession } from "@/store/SessionProvider";
import { useTheme } from "@/theme";
import { PIN_LENGTH } from "@/utils/pin";

type ConfirmPinSheetProps = {
  visible: boolean;
  /** e.g. "Send 25.00 USDT to Ama". */
  summary: string;
  onClose: () => void;
  /** Called once the PIN is right. Should do the send; the sheet shows a spinner until it resolves. */
  onConfirmed: () => Promise<void> | void;
  /** Shown under the spinner. Default "Sending…". */
  busyText?: string;
};

/** Bottom sheet asking for the 4-digit PIN before money moves (or a protection is turned off). */
export function ConfirmPinSheet({ visible, summary, onClose, onConfirmed, busyText = "Sending…" }: ConfirmPinSheetProps) {
  const { colors } = useTheme();
  const { hasPin, checkPin } = useSession();
  const [pin, setPin] = useState("");
  const [hasError, setHasError] = useState(false);
  const [isSending, setIsSending] = useState(false);

  // Start fresh each time the sheet opens.
  useEffect(() => {
    if (visible) {
      setPin("");
      setHasError(false);
      setIsSending(false);
    }
  }, [visible]);

  useEffect(() => {
    if (pin.length < PIN_LENGTH || isSending) return;
    const entered = pin;
    setPin("");
    (async () => {
      // Log In demo users never set a PIN, so any 4 digits work for them.
      const isRight = hasPin ? await checkPin(entered) : true;
      if (!isRight) {
        setHasError(true);
        return;
      }
      setIsSending(true);
      await onConfirmed();
    })();
  }, [pin, isSending, hasPin, checkPin, onConfirmed]);

  const onKeyPress = (key: string) => {
    if (isSending) return;
    setHasError(false);
    if (key === "back") setPin((p) => p.slice(0, -1));
    else if (pin.length < PIN_LENGTH) setPin((p) => p + key);
  };

  return (
    <BottomSheet visible={visible} onClose={isSending ? () => {} : onClose} title="Enter your PIN">
      <AppText variant="small" tone="secondary" className="text-center">
        {summary}
      </AppText>

      <View className="h-24 items-center justify-center">
        {isSending ? (
          <View className="items-center">
            <ActivityIndicator color={colors.accent} />
            <AppText variant="small" tone="secondary" className="mt-2">
              {busyText}
            </AppText>
          </View>
        ) : (
          <>
            <PinDots filled={pin.length} length={PIN_LENGTH} hasError={hasError} />
            <AppText variant="small" tone={hasError ? "error" : "faint"} className="mt-3">
              {hasError ? "Wrong PIN. Try again." : hasPin ? "The PIN you created when you signed up" : "Demo: any 4 digits"}
            </AppText>
          </>
        )}
      </View>

      <NumberPad onKeyPress={onKeyPress} />
    </BottomSheet>
  );
}
