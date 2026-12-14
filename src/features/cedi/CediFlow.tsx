import Ionicons from "@expo/vector-icons/Ionicons";
import type { ReactNode } from "react";
import { View } from "react-native";

import { Appear } from "@/components/motion";
import { AppText } from "@/components/ui";
import { AssetIcon } from "@/components/wallet";
import { useTheme } from "@/theme";
import { cn } from "@/utils/cn";

function Stop({
  icon,
  title,
  line,
  isMiddle,
  delay,
}: {
  icon: ReactNode;
  title: string;
  line: string;
  isMiddle?: boolean;
  delay: number;
}) {
  return (
    <Appear delay={delay} className="flex-1 items-center">
      <View
        className={cn(
          "h-14 w-14 items-center justify-center rounded-full border",
          isMiddle
            ? "border-signal bg-signal-soft"
            : "border-border-strong bg-card-raised",
        )}
      >
        {icon}
      </View>
      <AppText variant="small" weight="medium" className="mt-2 text-center" numberOfLines={1}>
        {title}
      </AppText>
      <AppText
        variant="caption"
        tone="secondary"
        className="mt-0.5 text-center"
      >
        {line}
      </AppText>
    </Appear>
  );
}

function Arrows({ delay }: { delay: number }) {
  const { colors } = useTheme();
  return (
    <Appear delay={delay} className="mt-4 w-6 items-center">
      <Ionicons name="swap-horizontal" size={20} color={colors["text-faint"]} />
    </Appear>
  );
}

/**
 * Mobile Money ⇄ cedi wallet ⇄ dollars and bitcoin. The picture behind the cedi wallet:
 * it's the stop between the money you have on MoMo and the dollars you hold in Kora.
 */
export function CediFlow() {
  const { colors } = useTheme();
  return (
    <View
      accessibilityLabel="Mobile Money, then your cedi wallet, then dollars and bitcoin, and back"
      className="flex-row items-start"
    >
      <Stop
        delay={0}
        icon={
          <Ionicons
            name="phone-portrait-outline"
            size={24}
            color={colors.text}
          />
        }
        title="MoMo"
        line="MTN, Telecel, AT"
      />
      <Arrows delay={120} />
      <Stop
        delay={200}
        isMiddle
        icon={<AssetIcon code="GHS" size={34} />}
        title="Cedi wallet"
        line="In Kora Coin"
      />
      <Arrows delay={320} />
      <Stop
        delay={400}
        icon={
          <View className="flex-row">
            <AssetIcon code="USDT" size={26} />
            <View className="-ml-2">
              <AssetIcon code="BTC" size={26} />
            </View>
          </View>
        }
        title="USDT, BTC"
        line="Dollars, Bitcoin"
      />
    </View>
  );
}
