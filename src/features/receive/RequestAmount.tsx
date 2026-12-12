import { View } from "react-native";

import { SectionHeader } from "@/components/layout";
import { AppText, Card, TextField } from "@/components/ui";
import { AssetSwitcher } from "@/features/send";
import type { AssetCode } from "@/types/wallet";

type RequestAmountProps = {
  amount: string;
  asset: AssetCode;
  onAmountChange: (amount: string) => void;
  onAssetChange: (asset: AssetCode) => void;
};

/** Optional: ask for a set amount. The QR code then fills it in for whoever scans it. */
export function RequestAmount({ amount, asset, onAmountChange, onAssetChange }: RequestAmountProps) {
  return (
    <Card>
      <SectionHeader title="Request an amount" />
      <AppText variant="small" tone="secondary" className="mt-1">
        Optional. The payer will see it already filled in.
      </AppText>
      <View className="mt-4">
        <AssetSwitcher value={asset} onChange={onAssetChange} />
      </View>
      <TextField
        className="mt-4"
        icon="cash-outline"
        value={amount}
        onChangeText={(text) => onAmountChange(text.replace(/[^0-9.]/g, "").replace(/(\..*)\./g, "$1"))}
        placeholder="Any amount"
        keyboardType="decimal-pad"
        maxLength={12}
      />
    </Card>
  );
}
