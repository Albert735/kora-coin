import { router, useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";
import { View } from "react-native";

import { NoticeBox } from "@/components/feedback";
import { ScreenContainer, TopBar } from "@/components/layout";
import { AppButton, AppText, Card, DetailRows, IconCircle, TicketDivider } from "@/components/ui";
import { ConfirmPinSheet } from "@/components/wallet";
import { MOMO_NETWORKS } from "@/data/mock";
import { useWalletFromParams } from "@/features/money";
import { useIsOnline } from "@/hooks/useIsOnline";
import { useWallet } from "@/hooks/useWallet";
import { parseAmount } from "@/utils/amountInput";
import { quoteMomoSend } from "@/utils/fees";
import { formatAmount, formatCedis } from "@/utils/formatCurrency";
import { maskPhone } from "@/utils/phone";

/** Cash out, step 3 (screen 40): check the details, confirm with PIN. */
export default function CashOutReviewScreen() {
  const wallet = useWalletFromParams();
  const params = useLocalSearchParams<{ asset: "GHS" | "USDT"; amount: string }>();
  const asset = params.asset === "USDT" ? "USDT" : "GHS";
  const amount = parseAmount(params.amount);
  const { rates, cashOut } = useWallet();
  const isOnline = useIsOnline();
  const [isPinOpen, setIsPinOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onConfirmed = useCallback(async () => {
    if (!wallet) return;
    const result = await cashOut({ wallet, asset, amount });
    setIsPinOpen(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    router.replace({ pathname: "/cash-out/done", params: { transactionId: result.transaction.id } });
  }, [wallet, cashOut, asset, amount]);

  if (!wallet) return null;

  const quote = quoteMomoSend(asset, amount, rates);
  const money = (value: number) => (asset === "GHS" ? formatCedis(value) : `${formatAmount(value)} USDT`);
  const networkName = MOMO_NETWORKS[wallet.network].name;

  return (
    <ScreenContainer
      footer={
        <AppButton
          title={isOnline ? `Cash out ${money(quote.totalDebit)}` : "You're offline"}
          icon={isOnline ? "lock-closed-outline" : "cloud-offline-outline"}
          disabled={!isOnline}
          onPress={() => setIsPinOpen(true)}
        />
      }
    >
      <TopBar title="Review cash out" />

      <Card className="mt-5 p-5">
        <View className="items-center">
          <IconCircle icon="phone-portrait-outline" size={56} />
          <AppText tone="secondary" className="mt-3">
            {networkName} gets
          </AppText>
          <AppText variant="amount-md" numeric style={{ fontSize: 48, lineHeight: 54 }}>
            {formatCedis(quote.receiveCedis)}
          </AppText>
          <AppText variant="small" tone="secondary" className="mt-1">
            {wallet.registeredName} · {maskPhone(wallet.phone)}
          </AppText>
        </View>

        <TicketDivider className="-mx-5 my-5" />
        <DetailRows
          rows={[
            { label: "From", value: asset === "GHS" ? "Cedi wallet" : "USDT wallet" },
            { label: "Amount", value: money(amount), numeric: true },
            ...(asset === "USDT" ? [{ label: "Rate", value: `1 USDT = ${formatCedis(quote.rate)}`, numeric: true }] : []),
            { label: "Fee (1%)", value: money(quote.fee), numeric: true },
            { label: "Arrives", value: "Usually within minutes" },
          ]}
        />
        <View className="my-4 h-px bg-border-strong" />
        <DetailRows rows={[{ label: "Total from your wallet", value: money(quote.totalDebit), numeric: true }]} />
      </Card>

      <NoticeBox className="mt-4" tone="info" message="Cash outs can't be reversed once the network accepts them." />
      {error ? (
        <AppText variant="small" tone="error" className="mt-3 text-center">
          {error}
        </AppText>
      ) : null}

      <ConfirmPinSheet
        visible={isPinOpen}
        summary={`Cash out ${formatCedis(quote.receiveCedis)} to ${networkName}`}
        onClose={() => setIsPinOpen(false)}
        onConfirmed={onConfirmed}
      />
    </ScreenContainer>
  );
}
