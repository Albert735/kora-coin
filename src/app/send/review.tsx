import { router, useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";
import { View } from "react-native";

import { NoticeBox } from "@/components/feedback";
import { ScreenContainer, TopBar } from "@/components/layout";
import { AppButton, AppText, Avatar, Card, TextField, TicketDivider } from "@/components/ui";
import { ASSETS, MOCK_CONTACTS } from "@/data/mock";
import { ConfirmPinSheet, DetailRows } from "@/features/send";
import { useWallet } from "@/hooks/useWallet";
import type { AssetCode } from "@/types/wallet";
import { parseAmount } from "@/utils/amountInput";
import { formatAmount, formatCedis } from "@/utils/formatCurrency";
import { formatInternationalPhone } from "@/utils/phone";

/** Send, step 3 (screen 26): check everything, add a note, confirm with PIN. */
export default function ReviewTransferScreen() {
  const params = useLocalSearchParams<{ recipientId: string; asset: AssetCode; amount: string }>();
  const recipient = MOCK_CONTACTS.find((c) => c.id === params.recipientId);
  const asset = params.asset;
  const amount = parseAmount(params.amount);
  const { rates, send } = useWallet();
  const [note, setNote] = useState("");
  const [isPinOpen, setIsPinOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const decimals = ASSETS[asset]?.decimals ?? 2;
  const unit = ASSETS[asset]?.unit || "GH₵";
  const amountText = asset === "GHS" ? formatCedis(amount) : `${formatAmount(amount, decimals)} ${unit}`;
  const cedis = amount * (rates.priceInCedis[asset] ?? 1);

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

  const firstName = recipient.name.split(" ")[0];

  return (
    <ScreenContainer
      footer={<AppButton title={`Send ${amountText}`} icon="lock-closed-outline" onPress={() => setIsPinOpen(true)} />}
    >
      <TopBar title="Review transfer" />

      <Card className="mt-5 p-5">
        <View className="items-center">
          <Avatar name={recipient.name} size={60} />
          <AppText weight="semibold" className="mt-3" style={{ fontSize: 18, lineHeight: 24 }}>
            {recipient.name}
          </AppText>
          <AppText variant="small" tone="secondary">
            @{recipient.username} · {formatInternationalPhone(recipient.phone)}
          </AppText>
          <AppText variant="amount-md" numeric className="mt-4" style={{ fontSize: 48, lineHeight: 54 }}>
            {amountText}
          </AppText>
          {asset !== "GHS" ? (
            <AppText tone="secondary" numeric>
              ≈ {formatCedis(cedis)}
            </AppText>
          ) : null}
        </View>

        <TicketDivider className="-mx-5 my-5" />

        <DetailRows
          rows={[
            { label: "From", value: `${asset === "GHS" ? "Cedi" : unit} wallet` },
            { label: "Amount", value: amountText, numeric: true },
            { label: "Transfer fee", value: "Free", tone: "accent" },
            { label: "Arrives", value: "Instantly" },
          ]}
        />
        <View className="my-4 h-px bg-border-strong" />
        <DetailRows rows={[{ label: "Total", value: amountText, numeric: true }]} />
      </Card>

      <TextField
        className="mt-4"
        icon="chatbubble-outline"
        value={note}
        onChangeText={setNote}
        placeholder={`Add a note for ${firstName} (optional)`}
        maxLength={60}
        returnKeyType="done"
      />

      <NoticeBox
        className="mt-4"
        message="Transfers to Kora Coin users arrive instantly and can't be reversed. Check the name before you send."
      />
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
        summary={`Send ${amountText} to ${firstName}`}
        onClose={() => setIsPinOpen(false)}
        onConfirmed={onConfirmed}
      />
    </ScreenContainer>
  );
}
