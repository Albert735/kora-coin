import { router, useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";
import { View } from "react-native";

import { NoticeBox } from "@/components/feedback";
import { ScreenContainer, TopBar } from "@/components/layout";
import { AppButton, AppText, Avatar, Card, DetailRows, IconCircle, TextField, TicketDivider, type DetailRow } from "@/components/ui";
import { ConfirmPinSheet } from "@/components/wallet";
import { ASSETS } from "@/data/mock";
import {
  FirstTimeWarning,
  VerifiedName,
  describeRecipient,
  useRecipientFromParams,
} from "@/features/send";
import { useIsOnline } from "@/hooks/useIsOnline";
import { useWallet } from "@/hooks/useWallet";
import type { AssetCode } from "@/types/wallet";
import { parseAmount } from "@/utils/amountInput";
import { quoteMomoSend } from "@/utils/fees";
import { formatAmount, formatCedis } from "@/utils/formatCurrency";

/** Send, step 3 (screen 26): check everything, add a note, confirm with PIN. */
export default function ReviewTransferScreen() {
  const { recipient } = useRecipientFromParams();
  const { asset, amount: amountParam } = useLocalSearchParams<{ asset: AssetCode; amount: string }>();
  const amount = parseAmount(amountParam);
  const { rates, send, hasSentTo } = useWallet();
  const isOnline = useIsOnline();
  const [note, setNote] = useState("");
  const [isPinOpen, setIsPinOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onConfirmed = useCallback(async () => {
    if (!recipient) return;
    const result = await send({ asset, amount, recipient, note });
    setIsPinOpen(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    router.replace({ pathname: "/send/success", params: { transactionId: result.transaction.id } });
  }, [recipient, send, asset, amount, note]);

  if (!recipient || !ASSETS[asset]) return null;

  const info = describeRecipient(recipient);
  const isMomo = recipient.kind === "momo";
  const isFirstTime = !hasSentTo(recipient);
  const decimals = ASSETS[asset].decimals;
  const unit = ASSETS[asset].unit || "GH₵";
  const money = (value: number) => (asset === "GHS" ? formatCedis(value) : `${formatAmount(value, decimals)} ${unit}`);

  const quote = isMomo ? quoteMomoSend(asset, amount, rates) : null;
  const total = quote ? quote.totalDebit : amount;

  const rows: DetailRow[] = quote
    ? [
        { label: "From", value: `${asset === "GHS" ? "Cedi" : unit} wallet` },
        { label: "To", value: info.destination },
        ...(asset === "GHS" ? [] : [{ label: "Rate", value: `1 ${unit} = ${formatCedis(quote.rate)}`, numeric: true }]),
        { label: "They receive", value: formatCedis(quote.receiveCedis), numeric: true },
        { label: "Fee (1%)", value: money(quote.fee), numeric: true },
        { label: "Arrives", value: "Within a few minutes" },
      ]
    : [
        { label: "From", value: `${asset === "GHS" ? "Cedi" : unit} wallet` },
        { label: "Amount", value: money(amount), numeric: true },
        { label: "Transfer fee", value: "Free" },
        { label: "Arrives", value: "Instantly" },
      ];

  return (
    <ScreenContainer
      footer={
        <AppButton
          title={isOnline ? `Send ${money(total)}` : "You're offline"}
          icon={isOnline ? "lock-closed-outline" : "cloud-offline-outline"}
          disabled={!isOnline}
          onPress={() => setIsPinOpen(true)}
        />
      }
    >
      <TopBar title="Review transfer" />

      <Card className="mt-5 p-5">
        <View className="items-center">
          {isMomo ? <IconCircle icon="phone-portrait-outline" size={60} /> : <Avatar name={info.name} size={60} />}
          <VerifiedName name={info.name} isVerified={info.isVerified} size={18} className="mt-3" />
          <AppText variant="small" tone="secondary">
            {info.subtitle}
          </AppText>
          {isMomo ? (
            <AppText variant="caption" tone="secondary" className="mt-0.5">
              Name checked with the network
            </AppText>
          ) : null}
          <AppText variant="amount-md" numeric className="mt-4" style={{ fontSize: 48, lineHeight: 54 }}>
            {money(amount)}
          </AppText>
          {asset !== "GHS" ? (
            <AppText tone="secondary" numeric>
              ≈ {formatCedis(amount * rates.priceInCedis[asset])}
            </AppText>
          ) : null}
        </View>

        <TicketDivider className="-mx-5 my-5" />
        <DetailRows rows={rows} />
        <View className="my-4 h-px bg-border-strong" />
        <DetailRows rows={[{ label: "Total from your wallet", value: money(total), numeric: true }]} />
      </Card>

      {isFirstTime ? <FirstTimeWarning firstName={info.firstName} className="mt-4" /> : null}

      <TextField
        className="mt-4"
        icon="chatbubble-outline"
        value={note}
        onChangeText={setNote}
        placeholder={`Add a note for ${info.firstName} (optional)`}
        maxLength={60}
        returnKeyType="done"
      />

      {!isFirstTime ? (
        <NoticeBox
          className="mt-4"
          message={
            isMomo
              ? "Mobile Money transfers can't be reversed once the network accepts them."
              : "Transfers to Kora Coin users arrive instantly and can't be reversed."
          }
        />
      ) : null}
      <AppText variant="caption" tone="faint" className="mt-3 text-center">
        Transfers may be subject to identity checks as required by Ghana law.
      </AppText>
      {error ? (
        <AppText variant="small" tone="error" className="mt-3 text-center">
          {error}
        </AppText>
      ) : null}

      <ConfirmPinSheet
        visible={isPinOpen}
        summary={`Send ${money(total)} to ${info.firstName}${isMomo ? ` (${info.destination})` : ""}`}
        onClose={() => setIsPinOpen(false)}
        onConfirmed={onConfirmed}
      />
    </ScreenContainer>
  );
}
