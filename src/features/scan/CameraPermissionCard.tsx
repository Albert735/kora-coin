import { Linking, View } from "react-native";

import { AppButton, AppText, IconCircle } from "@/components/ui";

type CameraPermissionCardProps = {
  /** False once the user has said "Don't allow" and the phone won't ask again. */
  canAskAgain: boolean;
  onAllow: () => void;
};

/** Screen 31: why the camera is needed, with Allow (or Open settings if it was turned off). */
export function CameraPermissionCard({ canAskAgain, onAllow }: CameraPermissionCardProps) {
  return (
    <View className="flex-1 items-center justify-center rounded-card border border-border bg-card px-6">
      <IconCircle icon="camera-outline" size={60} />
      <AppText variant="heading" className="mt-5 text-center">
        Allow camera to scan
      </AppText>
      <AppText tone="secondary" className="mt-2 text-center">
        Kora Coin only uses the camera to read payment QR codes. Nothing is recorded.
      </AppText>
      <AppButton
        className="mt-6 self-stretch"
        title={canAskAgain ? "Allow camera" : "Open settings"}
        onPress={canAskAgain ? onAllow : () => Linking.openSettings().catch(() => {})}
      />
      {!canAskAgain ? (
        <AppText variant="small" tone="faint" className="mt-3 text-center">
          Camera access is turned off for Kora Coin. Turn it on in Settings.
        </AppText>
      ) : null}
    </View>
  );
}
