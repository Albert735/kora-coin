import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, View } from "react-native";

import { PopDigits, Shake } from "@/components/motion";
import { AppText, Card } from "@/components/ui";
import { AssetIcon } from "@/components/wallet";
import { ASSETS } from "@/data/mock";
import { useTheme } from "@/theme";
import type { AssetCode } from "@/types/wallet";
import { cn } from "@/utils/cn";
import { formatAmount, formatCedis } from "@/utils/formatCurrency";

type ConvertCardProps = {
  label: string;
  asset: AssetCode;
  /** Text to show as the amount (what's typed, or the calculated result). */
  amountText: string;
  /** Faint when nothing is typed yet. */
  isPlaceholder?: boolean;
  balance: number;
  onPickAsset: () => void;
  /** "Max" link on the From card. */
  onMax?: () => void;
  hasError?: boolean;
};

/** One side of the conversion: asset button, big amount, and your balance. */
export function ConvertCard({ label, asset, amountText, isPlaceholder, balance, onPickAsset, onMax, hasError }: ConvertCardProps) {
  const { colors } = useTheme();
  const unit = ASSETS[asset].unit || "GH₵";
  const balanceText = asset === "GHS" ? formatCedis(balance) : `${formatAmount(balance, ASSETS[asset].decimals)} ${unit}`;

  return (
    <Card className={cn("px-4 py-4", hasError && "border-error")}>
      <View className="flex-row items-center justify-between">
        <AppText variant="small" tone="secondary">
          {label}
        </AppText>
        <View className="flex-row items-center gap-2">
          <AppText variant="small" tone="secondary" numeric>
            Balance: {balanceText}
          </AppText>
          {onMax ? (
            <Pressable accessibilityRole="button" onPress={onMax} hitSlop={8}>
              <AppText variant="small" tone="accent">
                Max
              </AppText>
            </Pressable>
          ) : null}
        </View>
      </View>

      <View className="mt-3 flex-row items-center justify-between gap-3">
        <View className="flex-1 overflow-hidden">
          <Shake trigger={hasError} className="self-start">
            <PopDigits
              text={amountText}
              variant="amount-md"
              numeric
              rise={16}
              tone={hasError ? "error" : isPlaceholder ? "faint" : "primary"}
              style={amountText.length > 10 ? { fontSize: 30, lineHeight: 36 } : undefined}
            />
          </Shake>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Change ${label.toLowerCase()} asset, now ${unit}`}
          onPress={onPickAsset}
          className="flex-row items-center gap-2 rounded-full bg-card-raised py-1.5 pl-1.5 pr-3 active:opacity-70"
        >
          <AssetIcon code={asset} size={28} />
          <AppText weight="medium">{unit}</AppText>
          <Ionicons name="chevron-down" size={14} color={colors["text-secondary"]} />
        </Pressable>
      </View>
    </Card>
  );
}
