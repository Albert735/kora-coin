import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, View } from "react-native";

import { useChangeFlash, useCountUp } from "@/components/motion";
import { AppText } from "@/components/ui";
import { ASSETS } from "@/data/mock";
import { useTheme } from "@/theme";
import type { AssetCode } from "@/types/wallet";
import { todayLine } from "@/utils/balanceChanges";
import { formatAmount, formatCedis } from "@/utils/formatCurrency";

type AssetBalanceProps = {
  code: AssetCode;
  balance: number;
  priceInCedis: number;
  change24h: number;
  /** How much this balance went up or down today. */
  changeToday: number;
  /** Shows an ⓘ next to "Your balance" that explains this wallet. */
  onInfo?: () => void;
};

/** "0.0042 BTC" counting up, its cedi value, and today's change. */
export function AssetBalance({
  code,
  balance,
  priceInCedis,
  change24h,
  changeToday,
  onInfo,
}: AssetBalanceProps) {
  const { colors } = useTheme();
  const asset = ASSETS[code];
  const shown = useCountUp(balance, 1000);
  const isCedi = code === "GHS";
  // While counting, keep the same number of decimals as the final amount so the width doesn't jump.
  const places =
    formatAmount(balance, asset.decimals).split(".")[1]?.length ?? 0;
  const amount = isCedi
    ? formatCedis(shown)
    : shown.toLocaleString("en-US", {
        minimumFractionDigits: places,
        maximumFractionDigits: places,
      });
  const line = todayLine(code, changeToday, change24h);
  const flash = useChangeFlash(balance);

  return (
    <View className="items-center">
      {onInfo ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Your balance. How this wallet works"
          hitSlop={12}
          onPress={onInfo}
          className="flex-row items-center gap-1.5"
        >
          <AppText variant="small" tone="secondary">
            Your balance
          </AppText>
          <Ionicons name="information-circle-outline" size={17} color={colors["text-secondary"]} />
        </Pressable>
      ) : (
        <AppText variant="small" tone="secondary">
          Your balance
        </AppText>
      )}
      <View className="mt-1 flex-row items-end">
        <AppText
          variant="amount"
          numeric
          tone={
            flash === "up" ? "success" : flash === "down" ? "error" : "primary"
          }
          style={
            amount.length > 11 ? { fontSize: 44, lineHeight: 52 } : undefined
          }
        >
          {amount}
        </AppText>
        {!isCedi ? (
          <AppText variant="amount-sm" tone="secondary" className="mb-2.5 ml-2">
            {asset.unit}
          </AppText>
        ) : null}
      </View>
      {!isCedi ? (
        <View className="mt-1 flex-row items-center gap-2">
          <AppText tone="secondary" numeric>
            ≈ {formatCedis(shown * priceInCedis)}
          </AppText>
          <View className="h-1 w-1 rounded-full bg-text-faint" />
          <AppText tone={line.tone} numeric>
            {line.text}
          </AppText>
        </View>
      ) : (
        <AppText
          tone={line.tone === "secondary" ? "secondary" : line.tone}
          className="mt-1"
          numeric
        >
          {line.tone === "secondary"
            ? "Ready to convert, send or cash out"
            : line.text}
        </AppText>
      )}
    </View>
  );
}
