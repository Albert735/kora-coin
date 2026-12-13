import { View } from "react-native";

import { Chip } from "@/components/ui";
import { CHART_RANGES, type ChartRange } from "@/data/mock";

/** 1D · 1W · 1M · 1Y under the chart. */
export function RangeChips({ value, onChange }: { value: ChartRange; onChange: (range: ChartRange) => void }) {
  return (
    <View className="flex-row justify-between">
      {CHART_RANGES.map((range) => (
        <Chip key={range} label={range} selected={range === value} onPress={() => onChange(range)} className="w-[23%]" />
      ))}
    </View>
  );
}
