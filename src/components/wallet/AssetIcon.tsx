import { View } from "react-native";

import { ASSETS } from "@/data/mock";
import { assetColors, fonts } from "@/theme";
import type { AssetCode } from "@/types/wallet";

import { AppText } from "../ui/AppText";

/** Round asset mark: colored symbol (₵ gold, ₮ green, ₿ orange) on a dark circle. */
export function AssetIcon({ code, size = 40 }: { code: AssetCode; size?: number }) {
  const asset = ASSETS[code];
  const color = assetColors[asset.color];
  return (
    <View
      style={{ width: size, height: size, borderRadius: size / 2, borderColor: color + "55", backgroundColor: color + "1F" }}
      className="items-center justify-center border"
    >
      <AppText style={{ color, fontFamily: fonts.semibold, fontSize: size * 0.42, lineHeight: size * 0.55 }}>{asset.glyph}</AppText>
    </View>
  );
}
