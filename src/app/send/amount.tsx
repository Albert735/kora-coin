import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { View } from "react-native";

import { ScreenContainer, TopBar } from "@/components/layout";
import { AppButton, NumberPad } from "@/components/ui";
import { ASSETS, MOMO_NETWORKS } from "@/data/mock";
import { AmountDisplay, AssetSwitcher, RecipientPill, toRecipientParams, useRecipientFromParams } from "@/features/send";
import { useWallet } from "@/hooks/useWallet";
import type { AssetCode } from "@/types/wallet";
import { applyAmountKey, parseAmount } from "@/utils/amountInput";
import { quoteMomoSend } from "@/utils/fees";
import { formatAmount, formatCedis } from "@/utils/formatCurrency";

/** Send, step 2 (screen 24): how much, and from which asset. */
export default function EnterAmountScreen() {
  const { recipient } = useRecipientFromParams();
  // A scanned "pay me" code can arrive with an amount and asset already filled in.
  const requested = useLocalSearchParams<{ amount?: string; asset?: AssetCode }>();
  const { balances, rates } = useWallet();
  const [asset, setAsset] = useState<AssetCode>(requested.asset ?? "USDT");
  const [typed, setTyped] = useState(requested.amount ?? "");

  if (!recipient) return null;

  const isMomo = recipient.kind === "momo";
  const amount = parseAmount(typed);
  const available = balances[asset];
  const unit = ASSETS[asset].unit || "GH₵";

  // Mobile Money: the wallet gets cedis; a 1% fee comes on top.
  const quote = isMomo ? quoteMomoSend(asset, amount, rates) : null;
  const totalDebit = quote ? quote.totalDebit : amount;
  const tooMuch = totalDebit > available + 1e-9;

  const inCedis = amount * rates.priceInCedis[asset];
  const equivalent = quote
    ? amount > 0
      ? `They get ${formatCedis(quote.receiveCedis)} · fee ${asset === "GHS" ? formatCedis(quote.fee) : `${formatAmount(quote.fee, ASSETS[asset].decimals)} ${unit}`}`
      : "They receive cedis in their wallet"
    : asset === "GHS"
      ? `≈ ${formatAmount(inCedis / rates.priceInCedis.USDT)} USDT`
      : `≈ ${formatCedis(inCedis)}`;

  const pillName = isMomo ? recipient.wallet.registeredName : recipient.contact.name;
  const pillDetail = isMomo ? MOMO_NETWORKS[recipient.wallet.network].name : `@${recipient.contact.username}`;

  return (
    <ScreenContainer
      scrollable={false}
      footer={
        <AppButton
          title="Review"
          disabled={amount <= 0 || tooMuch}
          onPress={() => router.push({ pathname: "/send/review", params: { ...toRecipientParams(recipient), asset, amount: typed } })}
        />
      }
    >
      <TopBar title="Enter amount" />
      <View className="mt-4">
        <RecipientPill name={pillName} detail={pillDetail} isMomo={isMomo} onChange={() => router.back()} />
      </View>

      <View className="flex-1 justify-center">
        <AmountDisplay
          typed={typed}
          asset={asset}
          available={available}
          equivalent={equivalent}
          error={tooMuch ? (isMomo ? `Not enough ${unit} (including the fee)` : `Not enough ${unit}`) : null}
        />
        <View className="mt-5">
          <AssetSwitcher
            value={asset}
            options={isMomo ? ["USDT", "GHS"] : undefined}
            onChange={(next) => {
              setAsset(next);
              setTyped("");
            }}
          />
        </View>
      </View>

      <NumberPad allowDecimal onKeyPress={(key) => setTyped((t) => applyAmountKey(t, key, ASSETS[asset].decimals))} />
    </ScreenContainer>
  );
}
