import { useEffect, useRef, useState } from "react";
import { AppState } from "react-native";

import { useBiometricLabel } from "@/hooks/useBiometricLabel";
import { useSession } from "@/store/SessionProvider";
import { useSettings } from "@/store/SettingsProvider";

import { LockScreen } from "./LockScreen";

/** Lock again if the app was in the background longer than this. */
const RELOCK_AFTER_MS = 60_000;

/**
 * Shows the lock screen when the app opens, and when it comes back after a minute away,
 * if the person has a PIN and "Ask for PIN" is on (Profile → Security).
 */
export function AppLock() {
  const { isOnboarded, hasPin, firstName, lastName } = useSession();
  const { lockOnOpen, biometricUnlock } = useSettings();
  const biometricLabel = useBiometricLabel();
  const shouldLock = isOnboarded && hasPin && lockOnOpen;
  const [isLocked, setIsLocked] = useState(shouldLock);
  const leftAt = useRef<number | null>(null);
  const shouldLockRef = useRef(shouldLock);
  shouldLockRef.current = shouldLock;

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "background") leftAt.current = Date.now();
      if (state === "active" && leftAt.current !== null) {
        if (shouldLockRef.current && Date.now() - leftAt.current > RELOCK_AFTER_MS) setIsLocked(true);
        leftAt.current = null;
      }
    });
    return () => subscription.remove();
  }, []);

  // Turning the setting off (or resetting the demo) unlocks.
  useEffect(() => {
    if (!shouldLock) setIsLocked(false);
  }, [shouldLock]);

  if (!isLocked) return null;
  return (
    <LockScreen
      name={`${firstName || "Kofi"} ${lastName || "Asante"}`}
      biometricLabel={biometricUnlock ? biometricLabel : null}
      onUnlock={() => setIsLocked(false)}
    />
  );
}
