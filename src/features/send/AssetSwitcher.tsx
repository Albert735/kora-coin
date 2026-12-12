import { View } from "react-native";

import { Chip } from "@/components/ui";
import type { AssetCode } from "@/types/wallet";

type AssetSwitcherProps = {
  value: AssetCode;
  onChange: (asset: AssetCode) => void;
  /** Which assets can be sent. Mobile Money sends can't use BTC. */
  options?: AssetCode[];
};

const LABEL: Record<AssetCode, string> = { USDT: "USDT", GHS: "GH₵", BTC: "BTC" };

/** USDT · GH₵ · BTC chips to pick what to send. USDT first: it's the main asset for sending. */
export function AssetSwitcher({ value, onChange, options = ["USDT", "GHS", "BTC"] }: AssetSwitcherProps) {
  return (
    <View className="flex-row justify-center gap-2">
      {options.map((code) => (
        <Chip key={code} label={LABEL[code]} selected={code === value} onPress={() => onChange(code)} />
      ))}
    </View>
  );
}
