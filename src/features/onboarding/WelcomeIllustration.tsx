import { View } from "react-native";

import { AssetIcon } from "@/components/wallet";
import { useTheme } from "@/theme";

/**
 * Three asset coins (₵, ₮, ₿) orbiting a glowing Kora Coin mark.
 * Built from plain views, so it's light on low-end phones.
 */
export function WelcomeIllustration({ size = 280 }: { size?: number }) {
  const { colors } = useTheme();
  const ring = (scale: number, opacity: number) => (
    <View
      style={{
        position: "absolute",
        width: size * scale,
        height: size * scale,
        borderRadius: (size * scale) / 2,
        borderWidth: 1,
        borderColor: colors.accent,
        opacity,
      }}
    />
  );

  return (
    <View style={{ width: size, height: size }} className="items-center justify-center self-center">
      {ring(1, 0.12)}
      {ring(0.72, 0.22)}
      {ring(0.44, 0.35)}

      {/* Centre mark */}
      <View
        style={{
          width: size * 0.3,
          height: size * 0.3,
          borderRadius: size * 0.15,
          shadowColor: colors.lime,
          shadowOpacity: 0.55,
          shadowRadius: 30,
          shadowOffset: { width: 0, height: 0 },
          elevation: 12,
        }}
        className="items-center justify-center bg-lime"
      >
        <View className="h-1/2 w-1/2 items-center justify-center rounded-full border-4 border-on-lime">
          <View className="h-2 w-2 rounded-full bg-on-lime" />
        </View>
      </View>

      {/* Orbiting coins */}
      <View style={{ position: "absolute", top: size * 0.04, right: size * 0.14 }}>
        <AssetIcon code="BTC" size={size * 0.17} />
      </View>
      <View style={{ position: "absolute", bottom: size * 0.12, left: size * 0.02 }}>
        <AssetIcon code="USDT" size={size * 0.19} />
      </View>
      <View style={{ position: "absolute", bottom: size * 0.02, right: size * 0.22 }}>
        <AssetIcon code="GHS" size={size * 0.14} />
      </View>
    </View>
  );
}
