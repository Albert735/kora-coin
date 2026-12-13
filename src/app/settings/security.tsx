import { router } from "expo-router";
import { useState } from "react";

import { NoticeBox } from "@/components/feedback";
import { ScreenContainer, TopBar } from "@/components/layout";
import { AppText, Toggle } from "@/components/ui";
import { ConfirmPinSheet } from "@/components/wallet";
import { SettingsGroup, SettingsRow } from "@/features/profile";
import { useBiometricLabel } from "@/hooks/useBiometricLabel";
import { askForBiometrics } from "@/services/biometrics";
import { useNotificationsStore } from "@/store/NotificationsProvider";
import { useSettings } from "@/store/SettingsProvider";

/** Security (screen 47): app lock, Face ID / fingerprint, change PIN, this device, safety tips. */
export default function SecurityScreen() {
  const { lockOnOpen, biometricUnlock, updateSettings } = useSettings();
  const biometricLabel = useBiometricLabel();
  const { notify } = useNotificationsStore();
  // Turning protection OFF needs the PIN, so someone holding an unlocked phone can't switch it off.
  const [pendingOff, setPendingOff] = useState<"lock" | null>(null);

  const onBiometricChange = async (value: boolean) => {
    if (!value) return updateSettings({ biometricUnlock: false });
    if (await askForBiometrics(`Turn on ${biometricLabel ?? "biometrics"}`)) updateSettings({ biometricUnlock: true });
  };

  return (
    <ScreenContainer>
      <TopBar title="Security" />

      <SettingsGroup title="Unlocking the app">
        <SettingsRow
          icon="lock-closed-outline"
          title="Ask for PIN"
          subtitle="When the app opens, and after a minute away"
          right={
            <Toggle
              label="Ask for PIN"
              value={lockOnOpen}
              onChange={(value) => (value ? updateSettings({ lockOnOpen: true }) : setPendingOff("lock"))}
            />
          }
        />
        <SettingsRow
          icon="scan-outline"
          title={biometricLabel ?? "Face ID or fingerprint"}
          subtitle={biometricLabel ? "Unlock without typing your PIN" : "Not set up on this phone"}
          right={
            <Toggle
              label={biometricLabel ?? "Face ID or fingerprint"}
              value={biometricUnlock && !!biometricLabel}
              disabled={!biometricLabel || !lockOnOpen}
              onChange={onBiometricChange}
            />
          }
        />
      </SettingsGroup>

      <SettingsGroup title="PIN">
        <SettingsRow
          icon="keypad-outline"
          title="Change PIN"
          subtitle="Used to unlock and to confirm every transfer"
          onPress={() => router.push("/settings/change-pin")}
        />
      </SettingsGroup>

      <SettingsGroup title="Devices">
        <SettingsRow
          icon="phone-portrait-outline"
          title="This phone"
          subtitle="Signed in · active now"
          right={
            <AppText variant="small" tone="success">
              Current
            </AppText>
          }
        />
      </SettingsGroup>

      <NoticeBox
        className="mt-5"
        message="Kora Coin staff will never ask for your PIN, a verification code or to move money to a 'safe' account. Anyone who does is a scammer."
      />

      <ConfirmPinSheet
        visible={pendingOff !== null}
        onClose={() => setPendingOff(null)}
        summary="Confirm it's you to turn off the app lock"
        busyText="Turning off…"
        onConfirmed={() => {
          updateSettings({ lockOnOpen: false, biometricUnlock: false });
          notify({
            kind: "security",
            title: "App lock turned off",
            body: "Anyone holding your phone can open Kora Coin. Turn it back on in Security.",
            link: { pathname: "/settings/security" },
          });
          setPendingOff(null);
        }}
      />
    </ScreenContainer>
  );
}
