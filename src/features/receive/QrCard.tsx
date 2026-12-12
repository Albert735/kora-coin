import { View } from "react-native";
import QRCode from "react-native-qrcode-svg";

import { AppText } from "@/components/ui";

type QrCardProps = {
  /** What the code holds, e.g. "koracoin://pay?u=kofi.asante". */
  value: string;
  /** Shown under the code, e.g. "Scan to pay Kofi". */
  caption: string;
  size?: number;
};

/** The pay-me QR code on a white tile (white keeps it scannable in dark mode), with a small orange mark. */
export function QrCard({ value, caption, size = 220 }: QrCardProps) {
  return (
    <View className="items-center">
      <View className="rounded-card bg-white p-5">
        <QRCode value={value} size={size} color="#0F1012" backgroundColor="#FFFFFF" ecl="M" />
        {/* Orange mark in the middle; error correction keeps the code readable under it */}
        <View pointerEvents="none" className="absolute inset-0 items-center justify-center">
          <View className="h-9 w-9 items-center justify-center rounded-[10px] bg-white">
            <View className="h-5 w-5 rounded-[5px] bg-signal" />
          </View>
        </View>
      </View>
      <AppText variant="small" tone="secondary" className="mt-3">
        {caption}
      </AppText>
    </View>
  );
}
