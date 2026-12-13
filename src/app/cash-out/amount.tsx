import { router } from "expo-router";
import { useState } from "react";
import { View } from "react-native";

import { ScreenContainer, TopBar } from "@/components/layout";
import { AppButton, NumberPad } from "@/components/ui";
import { toWalletParams, useWalletFromParams, WalletPill } from "@/features/money";
import { AmountDisplay, AssetSwitcher } from "@/features/send";
import { useWallet } from "@/hooks/useWallet";
import { applyAmountKey, parseAmount } from "@/utils/amountInput";
import { MOMO_LIMITS, quoteMomoSend } from "@/utils/fees";
import { formatAmount, formatCedis } from "@/utils/formatCurrency";

type FromAsset = "GHS" | "USDT";

/** Cash out, step 2 (screen 39): how much, from cedis or USDT. The wallet gets cedis; a 1% fee is added. */
export default function CashOutAmountScreen() {
  const wallet = useWalletFromParams();
  const { balances, rates } = useWallet();
  const [asset, setAsset] = useState<FromAsset>("GHS");
  const [typed, setTyped] = useState("");

  if (!wallet) return null;

  const amount = parseAmount(typed);
  const quote = quoteMomoSend(asset, amount, rates);
  const unit = asset === "GHS" ? "GH₵" : "USDT";
  const fee = asset === "GHS" ? formatCedis(quote.fee) : `${formatAmount(quote.fee)} USDT`;

  const error =
    quote.totalDebit > balances[asset] + 1e-9
      ? `Not enough ${unit} (including the fee)`
      : quote.receiveCedis > MOMO_LIMITS.max
        ? `The most you can cash out at once is ${formatCedis(MOMO_LIMITS.max, 0)}`
        : amount > 0 && quote.receiveCedis < MOMO_LIMITS.min
          ? `The least you can cash out is ${formatCedis(MOMO_LIMITS.min, 0)}`
          : null;

  const summary = amount > 0 ? `You'll get ${formatCedis(quote.receiveCedis)} · fee ${fee}` : "1% fee, at least GH₵ 1";

  return (
    <ScreenContainer
      scrollable={false}
      footer={
        <AppButton
          title="Review"
          disabled={amount <= 0 || !!error}
          onPress={() => router.push({ pathname: "/cash-out/review", params: { ...toWalletParams(wallet), asset, amount: typed } })}
        />
      }
    >
      <TopBar title="Cash out" />
      <View className="mt-4">
        <WalletPill wallet={wallet} />
      </View>

      <View className="flex-1 justify-center">
        <AmountDisplay typed={typed} asset={asset} available={balances[asset]} equivalent={summary} error={error} />
        <View className="mt-5">
          <AssetSwitcher
            value={asset}
            options={["GHS", "USDT"]}
            onChange={(next) => {
              setAsset(next as FromAsset);
              setTyped("");
            }}
          />
        </View>
      </View>

      <NumberPad allowDecimal onKeyPress={(key) => setTyped((t) => applyAmountKey(t, key, 2))} />
    </ScreenContainer>
  );
}
