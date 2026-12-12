import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { View } from "react-native";

import { ScreenContainer, TopBar } from "@/components/layout";
import { AppButton, NumberPad } from "@/components/ui";
import { ASSETS, MOCK_CONTACTS } from "@/data/mock";
import { AmountDisplay, AssetSwitcher, RecipientPill } from "@/features/send";
import { useWallet } from "@/hooks/useWallet";
import type { AssetCode } from "@/types/wallet";
import { applyAmountKey, parseAmount } from "@/utils/amountInput";
import { formatAmount, formatCedis } from "@/utils/formatCurrency";

/** Send, step 2 (screen 24): how much, and in which asset. */
export default function EnterAmountScreen() {
  const { recipientId } = useLocalSearchParams<{ recipientId: string }>();
  const recipient = MOCK_CONTACTS.find((c) => c.id === recipientId);
  const { balances, rates } = useWallet();
  const [asset, setAsset] = useState<AssetCode>("USDT");
  const [typed, setTyped] = useState("");

  if (!recipient) return null;

  const amount = parseAmount(typed);
  const available = balances[asset];
  const tooMuch = amount > available;
  const unit = ASSETS[asset].unit || "GH₵";

  // Show the value in cedis (or in USDT when sending cedis).
  const inCedis = amount * rates.priceInCedis[asset];
  const equivalent =
    asset === "GHS" ? `≈ ${formatAmount(inCedis / rates.priceInCedis.USDT)} USDT` : `≈ ${formatCedis(inCedis)}`;

  const onAssetChange = (next: AssetCode) => {
    setAsset(next);
    setTyped("");
  };

  return (
    <ScreenContainer
      scrollable={false}
      footer={
        <AppButton
          title="Review"
          disabled={amount <= 0 || tooMuch}
          onPress={() =>
            router.push({ pathname: "/send/review", params: { recipientId: recipient.id, asset, amount: typed } })
          }
        />
      }
    >
      <TopBar title="Enter amount" />
      <View className="mt-4">
        <RecipientPill recipient={recipient} onChange={() => router.back()} />
      </View>

      <View className="flex-1 justify-center">
        <AmountDisplay
          typed={typed}
          asset={asset}
          available={available}
          equivalent={equivalent}
          error={tooMuch ? `Not enough ${unit}` : null}
        />
        <View className="mt-5">
          <AssetSwitcher value={asset} onChange={onAssetChange} />
        </View>
      </View>

      <NumberPad allowDecimal onKeyPress={(key) => setTyped((t) => applyAmountKey(t, key, ASSETS[asset].decimals))} />
    </ScreenContainer>
  );
}
