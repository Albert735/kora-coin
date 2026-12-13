import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { View } from "react-native";

import { ScreenContainer, TopBar } from "@/components/layout";
import { AppButton, NumberPad } from "@/components/ui";
import { ASSETS } from "@/data/mock";
import { AssetPickerSheet, ConvertCard, RateLine, SwapButton, useLiveRate } from "@/features/convert";
import { useWallet } from "@/hooks/useWallet";
import type { AssetCode } from "@/types/wallet";
import { applyAmountKey, formatTypedAmount, parseAmount } from "@/utils/amountInput";
import { quoteConvert } from "@/utils/fees";
import { formatAmount } from "@/utils/formatCurrency";

type Side = "from" | "to";

/** Convert (screen 32): swap between GH₵, USDT and BTC at a live indicative rate. */
export default function ConvertScreen() {
  const params = useLocalSearchParams<{ from?: AssetCode; to?: AssetCode }>();
  const { balances } = useWallet();
  const [from, setFrom] = useState<AssetCode>(params.from ?? "GHS");
  const [to, setTo] = useState<AssetCode>(params.to ?? (params.from === "USDT" ? "GHS" : "USDT"));
  const [typed, setTyped] = useState("");
  const [picking, setPicking] = useState<Side | null>(null);
  const { rate, secondsLeft } = useLiveRate(from, to);

  const amount = parseAmount(typed);
  const quote = quoteConvert(amount, rate);
  const tooMuch = amount > balances[from] + 1e-9;
  const fromUnit = ASSETS[from].unit || "GH₵";

  const pick = (side: Side, asset: AssetCode) => {
    // Picking the asset already on the other side swaps them.
    if (side === "from") {
      if (asset === to) setTo(from);
      setFrom(asset);
    } else {
      if (asset === from) setFrom(to);
      setTo(asset);
    }
    setTyped("");
  };

  const swap = () => {
    setFrom(to);
    setTo(from);
    setTyped("");
  };

  const receiveText = amount > 0 ? formatAmount(quote.receive, ASSETS[to].decimals) : "0";

  return (
    <ScreenContainer
      scrollable={false}
      footer={
        <AppButton
          title={tooMuch ? `Not enough ${fromUnit}` : "Preview"}
          disabled={amount <= 0 || tooMuch}
          onPress={() => router.push({ pathname: "/convert/preview", params: { from, to, amount: typed } })}
        />
      }
    >
      <TopBar title="Convert" />

      <View className="mt-5">
        <ConvertCard
          label="You convert"
          asset={from}
          amountText={formatTypedAmount(typed)}
          isPlaceholder={typed === ""}
          balance={balances[from]}
          onPickAsset={() => setPicking("from")}
          onMax={() => setTyped(String(balances[from]))}
          hasError={tooMuch}
        />
        <SwapButton onPress={swap} />
        <ConvertCard
          label="You get"
          asset={to}
          amountText={receiveText}
          isPlaceholder={amount <= 0}
          balance={balances[to]}
          onPickAsset={() => setPicking("to")}
        />
      </View>

      <View className="mt-5">
        <RateLine from={from} to={to} rate={rate} secondsLeft={secondsLeft} />
      </View>

      <View className="flex-1 justify-end">
        <NumberPad allowDecimal onKeyPress={(key) => setTyped((t) => applyAmountKey(t, key, ASSETS[from].decimals))} />
      </View>

      <AssetPickerSheet
        visible={picking !== null}
        title={picking === "to" ? "Convert to" : "Convert from"}
        selected={picking === "to" ? to : from}
        balances={balances}
        onSelect={(asset) => picking && pick(picking, asset)}
        onClose={() => setPicking(null)}
      />
    </ScreenContainer>
  );
}
