import { router } from "expo-router";
import { useState } from "react";
import { View } from "react-native";

import { ScreenContainer, TopBar } from "@/components/layout";
import {
  AppButton,
  AppText,
  NumberPad,
  SegmentedControl,
} from "@/components/ui";
import {
  QuickAmounts,
  useWalletFromParams,
  WalletPill,
} from "@/features/money";
import { AmountDisplay } from "@/features/send";
import { useIsOnline } from "@/hooks/useIsOnline";
import { useWallet } from "@/hooks/useWallet";
import { applyAmountKey, parseAmount } from "@/utils/amountInput";
import { MOMO_LIMITS, quoteDeposit } from "@/utils/fees";
import { formatAmount, formatCedis } from "@/utils/formatCurrency";

type ReceiveAs = "GHS" | "USDT";

/** Add money, step 2 (screen 37): how many cedis, and keep them as cedis or turn them into USDT. */
export default function AddMoneyAmountScreen() {
  const wallet = useWalletFromParams();
  const { rates, startDeposit } = useWallet();
  const isOnline = useIsOnline();
  const [typed, setTyped] = useState("");
  const [receiveAs, setReceiveAs] = useState<ReceiveAs>("GHS");

  if (!wallet) return null;

  const cedis = parseAmount(typed);
  const quote = quoteDeposit(cedis, receiveAs, rates);
  const error =
    cedis > MOMO_LIMITS.max
      ? `The most you can add at once is ${formatCedis(MOMO_LIMITS.max, 0)}`
      : cedis > 0 && cedis < MOMO_LIMITS.min
        ? `The least you can add is ${formatCedis(MOMO_LIMITS.min, 0)}`
        : null;

  const summary =
    cedis <= 0
      ? receiveAs === "GHS"
        ? "Lands in your cedi wallet · no fee"
        : `Converted at 1 USDT = ${formatCedis(rates.priceInCedis.USDT)} · 1% fee`
      : receiveAs === "GHS"
        ? `You get ${formatCedis(quote.receive)} · no fee`
        : `You get ≈ ${formatAmount(quote.receive)} USDT · fee ${formatCedis(quote.feeCedis)}`;

  const onContinue = () => {
    const tx = startDeposit({ wallet, cedis, receiveAs });
    router.replace({
      pathname: "/add-money/approve",
      params: { transactionId: tx.id },
    });
  };

  return (
    <ScreenContainer
      scrollable={false}
      footer={
        <AppButton
          title={
            !isOnline
              ? "You're offline"
              : cedis > 0
                ? `Add ${formatCedis(cedis)}`
                : "Add money"
          }
          disabled={!isOnline || cedis <= 0 || !!error}
          onPress={onContinue}
        />
      }
    >
      <TopBar title="Add money" />
      <View className="mt-4">
        <WalletPill wallet={wallet} />
      </View>

      <View className="flex-1 justify-center">
        <AmountDisplay
          typed={typed}
          asset="GHS"
          equivalent={summary}
          error={error}
        />
        <View className="mt-5 px-6">
          <SegmentedControl
            value={receiveAs}
            onChange={setReceiveAs}
            options={[
              { value: "GHS", label: "Keep as cedis" },
              { value: "USDT", label: "Turn into USDT" },
            ]}
          />
          <AppText
            variant="caption"
            tone="secondary"
            className="mt-2 text-center"
          >
            {receiveAs === "GHS"
              ? "Lands in your cedi wallet, free. Convert or send it when you're ready."
              : "Becomes dollars straight away, for a 1% fee."}
          </AppText>
        </View>
        <View className="mt-4">
          <QuickAmounts onSelect={setTyped} />
        </View>
      </View>

      <NumberPad
        allowDecimal
        onKeyPress={(key) => setTyped((t) => applyAmountKey(t, key, 2))}
      />
    </ScreenContainer>
  );
}
