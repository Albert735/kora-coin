import { router, useLocalSearchParams } from "expo-router";
import { Share, View } from "react-native";

import { ScreenContainer } from "@/components/layout";
import { AppButton, AppText, Avatar, Card, TicketDivider } from "@/components/ui";
import { ASSETS } from "@/data/mock";
import { DetailRows, SuccessBadge } from "@/features/send";
import { useWallet } from "@/hooks/useWallet";
import { formatAmount, formatCedis } from "@/utils/formatCurrency";

/** Send, step 4 (screen 28): money sent, with a receipt. */
export default function SendSuccessScreen() {
  const { transactionId } = useLocalSearchParams<{ transactionId: string }>();
  const { getTransaction, rates } = useWallet();
  const tx = getTransaction(transactionId);

  if (!tx) return null;

  const unit = ASSETS[tx.asset].unit || "GH₵";
  const amountText = tx.asset === "GHS" ? formatCedis(tx.amount) : `${formatAmount(tx.amount, ASSETS[tx.asset].decimals)} ${unit}`;
  const firstName = tx.counterparty?.name.split(" ")[0] ?? tx.title;
  const dateText = tx.createdAt.toLocaleString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const onShare = () =>
    Share.share({
      message: `Kora Coin receipt\nSent ${amountText} to ${tx.title}\n${dateText}\nReference: ${tx.reference}\nStatus: Completed`,
    }).catch(() => {});

  const goHome = () => {
    router.dismissAll();
    router.navigate("/");
  };

  return (
    <ScreenContainer
      footer={
        <View className="gap-3">
          <AppButton title="Share receipt" variant="secondary" icon="share-outline" onPress={onShare} />
          <AppButton title="Done" onPress={goHome} />
        </View>
      }
    >
      <View className="mt-8">
        <SuccessBadge />
      </View>

      <Card className="mt-8 p-5">
        <View className="items-center">
          <AppText tone="secondary">Money sent</AppText>
          <AppText variant="amount-md" numeric style={{ fontSize: 52, lineHeight: 58 }}>
            {amountText}
          </AppText>
          {tx.asset !== "GHS" ? (
            <AppText tone="secondary" numeric>
              ≈ {formatCedis(tx.amount * rates.priceInCedis[tx.asset])}
            </AppText>
          ) : null}
          <View className="mt-3 flex-row items-center gap-2">
            <Avatar name={tx.title} size={24} />
            <AppText variant="small" tone="secondary">
              to {tx.title} · received instantly
            </AppText>
          </View>
        </View>

        <TicketDivider className="-mx-5 my-5" />

        <DetailRows
          rows={[
            { label: "Date", value: dateText },
            { label: "Fee", value: "Free", tone: "accent" },
            ...(tx.note ? [{ label: "Note", value: tx.note }] : []),
            { label: "Reference", value: tx.reference, numeric: true },
            { label: "Status", value: "Completed", tone: "success" as const },
          ]}
        />
      </Card>

      <AppText variant="small" tone="secondary" className="mt-4 text-center">
        {firstName} can use it straight away.
      </AppText>
    </ScreenContainer>
  );
}
