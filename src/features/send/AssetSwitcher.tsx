import { View } from "react-native";

import { Chip } from "@/components/ui";
import { ASSET_ORDER, ASSETS } from "@/data/mock";
import type { AssetCode } from "@/types/wallet";

type AssetSwitcherProps = {
  value: AssetCode;
  onChange: (asset: AssetCode) => void;
};

const LABEL: Record<AssetCode, string> = { USDT: "USDT", GHS: "GH₵", BTC: "BTC" };

/** USDT · GH₵ · BTC chips to pick what to send. USDT first: it's the main asset for sending. */
export function AssetSwitcher({ value, onChange }: AssetSwitcherProps) {
  const order: AssetCode[] = ["USDT", ...ASSET_ORDER.filter((code) => code !== "USDT")];
  return (
    <View className="flex-row justify-center gap-2">
      {order.map((code) => (
        <Chip
          key={code}
          label={LABEL[code] ?? ASSETS[code].unit}
          selected={code === value}
          onPress={() => onChange(code)}
        />
      ))}
    </View>
  );
}
