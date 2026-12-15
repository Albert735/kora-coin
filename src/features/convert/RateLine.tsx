import { View } from "react-native";

import { AppText, ProgressBar } from "@/components/ui";
import type { AssetCode } from "@/types/wallet";
import { formatRate } from "@/utils/formatRate";

import { QUOTE_SECONDS } from "./useLiveRate";

type RateLineProps = {
  from: AssetCode;
  to: AssetCode;
  rate: number;
  secondsLeft: number;
  total?: number;
};

/** "1 USDT = GH₵ 12.10 · Indicative · refreshes in 0:24" with a thin countdown bar. */
export function RateLine({ from, to, rate, secondsLeft, total = QUOTE_SECONDS }: RateLineProps) {
  return (
    <View>
      <View className="flex-row items-center justify-between">
        <AppText variant="small" numeric>
          {formatRate(from, to, rate)}
        </AppText>
        <AppText variant="small" tone="secondary" numeric>
          Refreshes in 0:{String(secondsLeft).padStart(2, "0")}
        </AppText>
      </View>
      <ProgressBar progress={secondsLeft / total} className="mt-2 h-1" />
      <AppText variant="caption" tone="faint" className="mt-2">
        Indicative rate · 0.5% conversion fee
      </AppText>
    </View>
  );
}
