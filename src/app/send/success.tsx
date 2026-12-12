import { router, useLocalSearchParams } from "expo-router";
import { Share, View } from "react-native";

import { ScreenContainer } from "@/components/layout";
import { AppButton, AppText, Avatar, Card, IconCircle, TicketDivider } from "@/components/ui";
import { ASSETS, MOMO_NETWORKS } from "@/data/mock";
import { DetailRows, SuccessBadge, type DetailRow } from "@/features/send";
import { useWallet } from "@/hooks/useWallet";
import { formatAmount, formatCedis } from "@/utils/formatCurrency";
import { maskPhone } from "@/utils/phone";

/** Send, step 4 (screen 28): money sent, with a receipt. */
export default function SendSuccessScreen() {
  const { transactionId } = useLocalSearchParams<{ transactionId: string }>();
  const { getTransaction, rates } = useWallet();
  const tx = getTransaction(transactionId);

  if (!tx) return null;

  const isMomo = tx.type === "sent-momo" && !!tx.momo;
  const decimals = ASSETS[tx.asset].decimals;
  const unit = ASSETS[tx.asset].unit || "GH₵";
  const money = (value: number) => (tx.asset === "GHS" ? formatCedis(value) : `${formatAmount(value, decimals)} ${unit}`);
  const firstName = tx.title.split(" ")[0];
  const networkName = tx.momo ? MOMO_NETWORKS[tx.momo.network].name : "";
  const dateText = tx.createdAt.toLocaleString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const rows: DetailRow[] = [
    { label: "Date", value: dateText },
    ...(isMomo && tx.momo
      ? [
          { label: "To", value: `${networkName} · ${maskPhone(tx.momo.phone)}` },
          { label: "They received", value: formatCedis(tx.receivedCedis ?? 0), numeric: true, tone: "accent" as const },
          { label: "Fee", value: money(tx.fee), numeric: true },
        ]
      : [{ label: "Fee", value: "Free", tone: "accent" as const }]),
    ...(tx.note ? [{ label: "Note", value: tx.note }] : []),
    { label: "Reference", value: tx.reference, numeric: true },
    { label: "Status", value: "Completed", tone: "success" },
  ];

  const onShare = () =>
    Share.share({
      message: [
        "Kora Coin receipt",
        `Sent ${money(tx.amount)} to ${tx.title}${isMomo ? ` (${networkName})` : ""}`,
        isMomo ? `They received ${formatCedis(tx.receivedCedis ?? 0)}` : null,
        dateText,
        `Reference: ${tx.reference}`,
        "Status: Completed",
      ]
        .filter(Boolean)
        .join("\n"),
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
          <AppText tone="secondary">{isMomo ? `Sent to ${networkName}` : "Money sent"}</AppText>
          <AppText variant="amount-md" numeric style={{ fontSize: 52, lineHeight: 58 }}>
            {isMomo ? formatCedis(tx.receivedCedis ?? 0) : money(tx.amount)}
          </AppText>
          {isMomo && tx.asset !== "GHS" ? (
            <AppText tone="secondary" numeric>
              from {money(tx.amount)}
            </AppText>
          ) : !isMomo && tx.asset !== "GHS" ? (
            <AppText tone="secondary" numeric>
              ≈ {formatCedis(tx.amount * rates.priceInCedis[tx.asset])}
            </AppText>
          ) : null}
          <View className="mt-3 flex-row items-center gap-2">
            {isMomo ? <IconCircle icon="phone-portrait-outline" size={24} /> : <Avatar name={tx.title} size={24} />}
            <AppText variant="small" tone="secondary">
              to {tx.title} · {isMomo ? "on its way to their wallet" : "received instantly"}
            </AppText>
          </View>
        </View>

        <TicketDivider className="-mx-5 my-5" />
        <DetailRows rows={rows} />
      </Card>

      <AppText variant="small" tone="secondary" className="mt-4 text-center">
        {isMomo ? `${firstName} will get an SMS from ${networkName}.` : `${firstName} can use it straight away.`}
      </AppText>
    </ScreenContainer>
  );
}
