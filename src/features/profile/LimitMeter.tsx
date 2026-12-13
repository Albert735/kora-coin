import { View } from "react-native";

import { AppText, ProgressBar } from "@/components/ui";
import { formatCedis } from "@/utils/formatCurrency";

type LimitMeterProps = {
  label: string;
  used: number;
  limit: number;
  resetsText: string;
};

/** "Daily · GH₵ 120.00 of GH₵ 10,000.00" with a bar and what's left. */
export function LimitMeter({ label, used, limit, resetsText }: LimitMeterProps) {
  const left = Math.max(0, limit - used);
  return (
    <View className="py-3">
      <View className="flex-row items-baseline justify-between">
        <AppText weight="medium">{label}</AppText>
        <AppText variant="small" tone="secondary" numeric>
          {formatCedis(used)} of {formatCedis(limit)}
        </AppText>
      </View>
      <ProgressBar progress={used / limit} className="mt-3" />
      <View className="mt-2 flex-row justify-between">
        <AppText variant="small" tone="secondary" numeric>
          {formatCedis(left)} left
        </AppText>
        <AppText variant="small" tone="faint">
          {resetsText}
        </AppText>
      </View>
    </View>
  );
}
