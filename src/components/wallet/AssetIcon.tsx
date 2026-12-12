import { View } from "react-native";

import { ASSETS } from "@/data/mock";
import { colors, fonts } from "@/theme";
import type { AssetCode } from "@/types/wallet";

import { AppText } from "../ui/AppText";

/** Solid colored circle with the asset's symbol: ₵ gold, ₮ green, ₿ orange. */
export function AssetIcon({ code, size = 36 }: { code: AssetCode; size?: number }) {
  const asset = ASSETS[code];
  return (
    <View
      style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: colors[asset.color] }}
      className="items-center justify-center"
    >
      <AppText
        className="text-white"
        style={{ fontFamily: fonts.bold, fontSize: size * 0.42, lineHeight: size * 0.55 }}
      >
        {asset.glyph}
      </AppText>
    </View>
  );
}
