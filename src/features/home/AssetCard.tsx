import { Pressable } from "react-native";

import { AppText } from "@/components/ui";
import { AssetIcon } from "@/components/wallet";
import { ASSETS } from "@/data/mock";
import type { AssetCode } from "@/types/wallet";
import { formatAmount, formatChange } from "@/utils/formatCurrency";

type AssetCardProps = {
  code: AssetCode;
  balance: number;
  valueInCedis: number;
  change24h: number;
  onPress?: () => void;
};

/** Card for one asset: icon, name, balance, cedi value and 24h change. */
export function AssetCard({ code, balance, valueInCedis, change24h, onPress }: AssetCardProps) {
  const asset = ASSETS[code];
  const isCedi = code === "GHS";

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="flex-1 rounded-card border border-border bg-surface p-3.5 active:bg-surface-raised"
    >
      <AssetIcon code={code} />
      <AppText variant="caption" tone="muted" className="mt-3">
        {asset.label}
      </AppText>
      <AppText variant="heading" numeric numberOfLines={1} adjustsFontSizeToFit className={code === "BTC" ? "font-mono" : undefined}>
        {formatAmount(balance, asset.decimals)}
      </AppText>
      {!isCedi ? (
        <AppText variant="caption" tone="muted" numeric>
          ≈ GH₵ {formatAmount(valueInCedis, 0)}
        </AppText>
      ) : null}
      <AppText variant="caption" tone={change24h < 0 ? "error" : "success"} numeric className="mt-0.5">
        {formatChange(change24h)}
      </AppText>
    </Pressable>
  );
}
