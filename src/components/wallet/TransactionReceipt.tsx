import { View } from "react-native";

import { ASSETS, MOMO_NETWORKS } from "@/data/mock";
import type { Rates, Transaction, TransactionStatus } from "@/types/wallet";
import { formatAmount, formatCedis } from "@/utils/formatCurrency";
import { formatRate as formatConvertRate } from "@/utils/formatRate";
import { maskPhone } from "@/utils/phone";

import { AppText } from "../ui/AppText";
import { Avatar } from "../ui/Avatar";
import { Card } from "../ui/Card";
import { DetailRows, type DetailRow } from "../ui/DetailRows";
import { IconCircle, type IconName } from "../ui/IconButton";
import { TicketDivider } from "../ui/TicketDivider";

const STATUS: Record<
  TransactionStatus,
  { label: string; tone: "success" | "warning" | "primary" }
> = {
  completed: { label: "Completed", tone: "success" },
  pending: { label: "Pending", tone: "warning" },
  failed: { label: "Failed", tone: "primary" },
};

/** Words and icon for the top of the receipt, per kind of transaction. */
function describe(tx: Transaction): {
  heading: string;
  icon?: IconName;
  toLine: string;
} {
  const network = tx.momo ? MOMO_NETWORKS[tx.momo.network].name : "";
  switch (tx.type) {
    case "sent":
      return { heading: "Money sent", toLine: `to ${tx.title}` };
    case "sent-momo":
      return {
        heading: `Sent to ${network}`,
        icon: "phone-portrait-outline",
        toLine: `to ${tx.title}`,
      };
    case "received":
      return { heading: "Money received", toLine: `from ${tx.title}` };
    case "deposit":
      return { heading: "Money added", icon: "add-outline", toLine: tx.title };
    case "cash-out":
      return {
        heading: "Cashed out",
        icon: "business-outline",
        toLine: tx.title,
      };
    case "converted":
      return {
        heading: "Converted",
        icon: "swap-horizontal-outline",
        toLine: tx.title,
      };
  }
}

/** Ticket-style receipt for one transaction. Used after sending and on the transaction details screen. */
export function TransactionReceipt({
  tx,
  rates,
}: {
  tx: Transaction;
  rates: Rates;
}) {
  const decimals = ASSETS[tx.asset].decimals;
  const unit = ASSETS[tx.asset].unit || "GH₵";
  const money = (value: number) =>
    tx.asset === "GHS"
      ? formatCedis(value)
      : `${formatAmount(value, decimals)} ${unit}`;
  // Money that left for a Mobile Money wallet: someone else's (sent-momo) or your own (cash-out).
  const isMomo =
    (tx.type === "sent-momo" || tx.type === "cash-out") && !!tx.momo;
  const isDeposit = tx.type === "deposit" && !!tx.momo;
  const isConvert =
    tx.type === "converted" && !!tx.toAsset && tx.toAmount !== undefined;
  const convertedText =
    isConvert && tx.toAsset
      ? tx.toAsset === "GHS"
        ? formatCedis(tx.toAmount ?? 0)
        : `${formatAmount(tx.toAmount ?? 0, ASSETS[tx.toAsset].decimals)} ${ASSETS[tx.toAsset].unit}`
      : "";
  const isPerson = tx.type === "sent" || tx.type === "received";
  const { heading, icon, toLine } = describe(tx);
  const status = STATUS[tx.status];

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
          {
            label: "To",
            value: `${MOMO_NETWORKS[tx.momo.network].name} · ${maskPhone(tx.momo.phone)}`,
          },
          {
            label: "They received",
            value: formatCedis(tx.receivedCedis ?? 0),
            numeric: true,
          },
        ]
      : []),
    ...(isDeposit && tx.momo
      ? [
          {
            label: "From",
            value: `${MOMO_NETWORKS[tx.momo.network].name} · ${maskPhone(tx.momo.phone)}`,
          },
          {
            label: "You paid",
            value: formatCedis(tx.paidCedis ?? 0),
            numeric: true,
          },
          ...(tx.rate
            ? [
                {
                  label: "Rate",
                  value: `1 USDT = ${formatCedis(tx.rate)}`,
                  numeric: true,
                },
              ]
            : []),
        ]
      : []),
    ...(isConvert && tx.rate && tx.toAsset
      ? [
          {
            label: "Rate",
            value: formatConvertRate(tx.asset, tx.toAsset, tx.rate),
            numeric: true,
          },
        ]
      : []),
    ...(tx.counterparty
      ? [
          {
            label: tx.type === "received" ? "From" : "To",
            value: `@${tx.counterparty.username}`,
          },
        ]
      : []),
    { label: "Fee", value: tx.fee > 0 ? money(tx.fee) : "Free", numeric: true },
    ...(tx.note ? [{ label: "Note", value: tx.note }] : []),
    { label: "Reference", value: tx.reference, numeric: true },
    { label: "Status", value: status.label, tone: status.tone },
  ];

  const amountText = isMomo
    ? formatCedis(tx.receivedCedis ?? 0)
    : isConvert
      ? convertedText
      : money(tx.amount);
  // Long amounts step down so "25.00 USDT" stays on one line on small phones.
  const amountSize =
    amountText.length <= 8
      ? 50
      : Math.max(30, Math.floor((50 * 8) / amountText.length));

  return (
    <Card className="p-5">
      <View className="items-center">
        <AppText tone="secondary">{heading}</AppText>
        <AppText
          variant="amount-md"
          numeric
          numberOfLines={1}
          adjustsFontSizeToFit
          style={{ fontSize: amountSize, lineHeight: amountSize * 1.16 }}
        >
          {amountText}
        </AppText>
        {isConvert ? (
          <AppText tone="secondary" numeric>
            from {money(tx.amount)}
          </AppText>
        ) : isMomo && tx.asset !== "GHS" ? (
          <AppText tone="secondary" numeric>
            from {money(tx.amount)}
          </AppText>
        ) : tx.asset !== "GHS" ? (
          <AppText tone="secondary" numeric>
            ≈ {formatCedis(tx.amount * rates.priceInCedis[tx.asset])}
          </AppText>
        ) : null}
        <View className="mt-3 flex-row items-center gap-2">
          {isPerson ? (
            <Avatar name={tx.title} size={24} />
          ) : (
            <IconCircle icon={icon ?? "receipt-outline"} size={24} />
          )}
          <AppText variant="small" tone="secondary">
            {toLine}
          </AppText>
        </View>
      </View>

      <TicketDivider className="-mx-5 my-5" />
      <DetailRows rows={rows} />
    </Card>
  );
}
