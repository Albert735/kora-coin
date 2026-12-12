import { CameraView, useCameraPermissions } from "expo-camera";
import { router, useIsFocused } from "expo-router";
import { useCallback, useRef, useState } from "react";
import { ActivityIndicator, Pressable, useWindowDimensions, View } from "react-native";

import { ScreenContainer, ScreenHeader } from "@/components/layout";
import { AppButton, AppText, ArrowLink, IconCircle } from "@/components/ui";
import { CameraPermissionCard, ScanFrame, resolveScan, type ScanResult } from "@/features/scan";
import { toRecipientParams } from "@/features/send";
import { useWallet } from "@/hooks/useWallet";
import { useTheme } from "@/theme";
import { buildPayLink } from "@/utils/payLink";

/** A sample code to try without a second phone: Ama asking for 25 USDT. */
const SAMPLE_CODE = buildPayLink({ username: "ama.mensah", amount: "25", asset: "USDT" });

/** Scan (screens 30–31): point the camera at someone's Kora Coin code to pay them. */
export default function ScanScreen() {
  const isFocused = useIsFocused();
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const { user } = useWallet();
  const [permission, requestPermission] = useCameraPermissions();
  const [problem, setProblem] = useState<Extract<ScanResult, { ok: false }> | null>(null);
  const isHandling = useRef(false);

  const boxSize = Math.min(width - 40, 360);

  const onCode = useCallback(
    (data: string) => {
      if (isHandling.current) return;
      isHandling.current = true;
      const result = resolveScan(data, user.username);
      if (!result.ok) {
        setProblem(result);
        return;
      }
      router.push({
        pathname: "/send/amount",
        params: {
          ...toRecipientParams({ kind: "kora", contact: result.contact }),
          ...(result.request.amount ? { amount: result.request.amount } : {}),
          ...(result.request.asset ? { asset: result.request.asset } : {}),
        },
      });
      // Allow another scan once the user comes back to this tab.
      setTimeout(() => (isHandling.current = false), 1200);
    },
    [user.username],
  );

  const scanAgain = () => {
    setProblem(null);
    isHandling.current = false;
  };

  return (
    <ScreenContainer hasTabBar>
      <ScreenHeader eyebrow="Scan to" title="Pay" />
      <AppText tone="secondary" className="mt-2">
        Point your camera at someone's Kora Coin code.
      </AppText>

      <View className="mt-5 overflow-hidden rounded-card bg-card" style={{ height: boxSize }}>
        {!permission ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator color={colors.accent} />
          </View>
        ) : !permission.granted ? (
          <CameraPermissionCard canAskAgain={permission.canAskAgain} onAllow={requestPermission} />
        ) : (
          <>
            {/* Only run the camera while this tab is on screen, to save battery. */}
            {isFocused && !problem ? (
              <CameraView
                style={{ flex: 1 }}
                facing="back"
                barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
                onBarcodeScanned={({ data }) => onCode(data)}
              />
            ) : (
              <View className="flex-1 bg-black" />
            )}
            <View className="absolute inset-0 justify-center">
              <ScanFrame size={boxSize * 0.72} />
            </View>
          </>
        )}

        {problem ? (
          <View className="absolute inset-0 items-center justify-center bg-black/80 px-6">
            <IconCircle icon="alert-circle-outline" size={56} color={colors.error} />
            <AppText variant="heading" className="mt-4 text-center" style={{ color: "#F2F2F4" }}>
              {problem.title}
            </AppText>
            <AppText className="mt-1 text-center" style={{ color: "rgba(242,242,244,0.7)" }}>
              {problem.message}
            </AppText>
            <AppButton title="Scan again" className="mt-5 self-stretch" onPress={scanAgain} />
          </View>
        ) : null}
      </View>

      <View className="mt-5 flex-row items-center justify-between">
        <ArrowLink label="Show my code" onPress={() => router.push("/receive")} />
        <Pressable accessibilityRole="button" onPress={() => onCode(SAMPLE_CODE)} hitSlop={8}>
          <AppText variant="small" tone="secondary" className="underline">
            Demo: use a sample code
          </AppText>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}
