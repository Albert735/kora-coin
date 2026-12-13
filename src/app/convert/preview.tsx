import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { View } from "react-native";

import { ScreenContainer, TopBar } from "@/components/layout";
import { AppButton, AppText, Card, DetailRows, TicketDivider } from "@/components/ui";
import { AssetIcon } from "@/components/wallet";
import { ASSETS } from "@/data/mock";
import { useLiveRate } from "@/features/convert";
import { useIsOnline } from "@/hooks/useIsOnline";
import { useWallet } from "@/hooks/useWallet";
import type { AssetCode } from "@/types/wallet";
import { parseAmount } from "@/utils/amountInput";
import { quoteConvert } from "@/utils/fees";
import { formatAmount, formatCedis } from "@/utils/formatCurrency";
import { formatRate } from "@/utils/formatRate";

/** How long the preview holds the rate before refreshing it. */
const HOLD_SECONDS = 15;

/** Convert, step 2 (screen 34): the exact amounts, rate and fee, held for 15 seconds. */
export default function ConvertPreviewScreen() {
  const params = useLocalSearchParams<{ from: AssetCode; to: AssetCode; amount: string }>();
  const from = params.from;
  const to = params.to;
  const amount = parseAmount(params.amount);
  const { convert } = useWallet();
  const isOnline = useIsOnline();
  const { rate, secondsLeft } = useLiveRate(from, to, HOLD_SECONDS);
  const [isConverting, setIsConverting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!ASSETS[from] || !ASSETS[to]) return null;

  const quote = quoteConvert(amount, rate);
  const money = (asset: AssetCode, value: number) =>
    asset === "GHS" ? formatCedis(value) : `${formatAmount(value, ASSETS[asset].decimals)} ${ASSETS[asset].unit}`;

  const onConvert = async () => {
    setIsConverting(true);
    const result = await convert({ from, to, amount, rate });
    setIsConverting(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    router.replace({ pathname: "/convert/done", params: { transactionId: result.transaction.id } });
  };

  return (
    <ScreenContainer footer={
        <AppButton
          title={isOnline ? "Convert now" : "You're offline"}
          disabled={!isOnline}
          loading={isConverting}
          onPress={onConvert}
        />
      }>
      <TopBar title="Preview" />

      <Card className="mt-5 p-5">
        <View className="flex-row items-center justify-center gap-4">
          <AssetIcon code={from} size={48} />
          <AppText tone="secondary">→</AppText>
          <AssetIcon code={to} size={48} />
        </View>
        <View className="mt-4 items-center">
          <AppText tone="secondary">You get</AppText>
          <AppText variant="amount-md" numeric style={{ fontSize: 44, lineHeight: 50 }}>
            {money(to, quote.receive)}
          </AppText>
          <AppText tone="secondary" numeric>
            for {money(from, amount)}
          </AppText>
        </View>

        <TicketDivider className="-mx-5 my-5" />
        <DetailRows
          rows={[
            { label: "Rate", value: formatRate(from, to, rate), numeric: true },
            { label: "Fee (0.5%)", value: money(from, quote.fee), numeric: true },
            { label: "You convert", value: money(from, amount), numeric: true },
            { label: "You get", value: money(to, quote.receive), numeric: true },
          ]}
        />
      </Card>

      <AppText variant="small" tone="secondary" className="mt-4 text-center" numeric>
        Rate held for 0:{String(secondsLeft).padStart(2, "0")}, then it refreshes.
      </AppText>
      <AppText variant="caption" tone="faint" className="mt-1 text-center">
        Indicative rates. Conversions happen instantly and can't be undone.
      </AppText>
      {error ? (
        <AppText variant="small" tone="error" className="mt-3 text-center">
          {error}
        </AppText>
      ) : null}
    </ScreenContainer>
  );
}
