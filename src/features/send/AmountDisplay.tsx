import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";

import { AppText } from "@/components/ui";
import { ASSETS } from "@/data/mock";
import { useTheme } from "@/theme";
import type { AssetCode } from "@/types/wallet";
import { formatTypedAmount } from "@/utils/amountInput";
import { formatAmount, formatCedis } from "@/utils/formatCurrency";

type AmountDisplayProps = {
  /** What's been typed so far, e.g. "25.5". */
  typed: string;
  asset: AssetCode;
  /** Balance shown in the "Available" pill. Leave out to hide the pill (e.g. Add money). */
  available?: number;
  /** Equivalent value line, e.g. "≈ GH₵ 375.00". */
  equivalent: string;
  /** Turns the amount red and shows the message (e.g. "Not enough USDT"). */
  error?: string | null;
};

/** The big amount being typed, with its cedi equivalent and the available balance. */
export function AmountDisplay({ typed, asset, available, equivalent, error }: AmountDisplayProps) {
  const { colors } = useTheme();
  const isCedi = asset === "GHS";
  const unit = ASSETS[asset].unit;
  const isEmpty = typed === "";

  return (
    <View className="items-center">
      <View className="flex-row items-end">
        {isCedi ? (
          <AppText variant="amount-md" tone={isEmpty ? "faint" : "primary"} className="mb-2 mr-1">
            GH₵
          </AppText>
        ) : null}
        <AppText
          variant="amount"
          tone={error ? "error" : isEmpty ? "faint" : "primary"}
          numeric
          numberOfLines={1}
          adjustsFontSizeToFit
          style={{ fontSize: 72, lineHeight: 80 }}
        >
          {formatTypedAmount(typed)}
        </AppText>
        {!isCedi ? (
          <AppText variant="amount-sm" tone="secondary" className="mb-3 ml-2">
            {unit}
          </AppText>
        ) : null}
      </View>

      <AppText tone={error ? "error" : "secondary"} numeric>
        {error ?? equivalent}
      </AppText>

      {available !== undefined ? (
        <View className="mt-4 flex-row items-center gap-1.5 rounded-full border border-border-strong bg-card px-3 py-1.5">
          <Ionicons name="wallet-outline" size={14} color={colors["text-secondary"]} />
          <AppText variant="small" tone="secondary" numeric>
            Available: {isCedi ? formatCedis(available) : `${formatAmount(available, ASSETS[asset].decimals)} ${unit}`}
          </AppText>
        </View>
      ) : null}
    </View>
  );
}
