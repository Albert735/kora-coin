import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";

import { useChangeFlash, useCountUp } from "@/components/motion";
import { AppText } from "@/components/ui";
import { AssetIcon } from "@/components/wallet";
import { ASSET_ORDER, ASSETS } from "@/data/mock";
import { balanceGradient as g } from "@/theme";
import type { AssetCode, Balances } from "@/types/wallet";
import { formatAmount } from "@/utils/formatCurrency";

// Fixed colours: the balance card looks the same in light and dark mode.
const UP = "#30C77B";
const DOWN = "#FF6B5E";

function Holding({
  code,
  balance,
  changeToday,
  isHidden,
}: {
  code: AssetCode;
  balance: number;
  changeToday: number;
  isHidden: boolean;
}) {
  const asset = ASSETS[code];
  const shown = useCountUp(balance, 900);
  const flash = useChangeFlash(balance);
  const moved = Math.abs(changeToday) >= 10 ** -asset.decimals;
  // The flag already says "cedis", so no GH₵ here; while counting, keep the final number of
  // decimals so the pill doesn't jump in width (or show eight BTC digits mid-count).
  const finalText = code === "GHS" ? formatAmount(balance, balance >= 1000 ? 0 : 2) : formatAmount(balance, asset.decimals);
  const places = finalText.split(".")[1]?.length ?? 0;
  const text = shown.toLocaleString("en-US", { minimumFractionDigits: places, maximumFractionDigits: places });

  return (
    <View
      accessibilityLabel={`${asset.unit || "Cedis"}: ${isHidden ? "hidden" : finalText}`}
      className="flex-row items-center gap-1.5 rounded-full py-1 pl-1 pr-2"
      style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
    >
      <AssetIcon code={code} size={18} />
      <AppText
        variant="caption"
        weight="medium"
        numeric
        style={{
          color: flash === "up" ? UP : flash === "down" ? DOWN : g.text,
        }}
      >
        {isHidden ? "••••" : text}
      </AppText>
      {moved && !isHidden ? (
        <Ionicons
          name={changeToday > 0 ? "arrow-up" : "arrow-down"}
          size={11}
          color={changeToday > 0 ? UP : DOWN}
        />
      ) : null}
    </View>
  );
}

/**
 * What the total is made of: cedis, USDT and BTC side by side on the balance card.
 * A conversion barely moves the total (only the fee), so this is where it shows:
 * one amount goes up, the other down, each with an arrow for today's direction.
 */
export function HoldingsRow({
  balances,
  changeToday,
  isHidden,
}: {
  balances: Balances;
  changeToday: Balances;
  isHidden: boolean;
}) {
  return (
    <View className="mt-4 flex-row flex-wrap gap-1.5">
      {ASSET_ORDER.map((code) => (
        <Holding
          key={code}
          code={code}
          balance={balances[code]}
          changeToday={changeToday[code]}
          isHidden={isHidden}
        />
      ))}
    </View>
  );
}
