import Ionicons from "@expo/vector-icons/Ionicons";
import type { ReactNode } from "react";
import { View } from "react-native";

import { Appear } from "@/components/motion";
import { AppText } from "@/components/ui";
import { AssetIcon } from "@/components/wallet";
import { useTheme } from "@/theme";
import { cn } from "@/utils/cn";

function Step({
  icon,
  title,
  line,
  isCurrent,
  delay,
}: {
  icon: ReactNode;
  title: string;
  line: string;
  isCurrent?: boolean;
  delay: number;
}) {
  return (
    <Appear delay={delay}>
      <View
        className={cn(
          "flex-row items-center gap-3.5 rounded-2xl border px-4 py-3.5",
          isCurrent ? "border-signal bg-signal-soft" : "border-border bg-card-raised",
        )}
      >
        <View className="h-10 w-10 items-center justify-center">{icon}</View>
        <View className="min-w-0 flex-1">
          <AppText weight="medium">{title}</AppText>
          <AppText variant="small" tone="secondary" className="mt-0.5">
            {line}
          </AppText>
        </View>
        {isCurrent ? (
          <AppText variant="caption" tone="accent" weight="medium">
            You are here
          </AppText>
        ) : null}
      </View>
    </Appear>
  );
}

function Link({ delay }: { delay: number }) {
  const { colors } = useTheme();
  return (
    <Appear delay={delay} className="items-center py-1.5">
      <Ionicons name="swap-vertical" size={18} color={colors["text-faint"]} />
    </Appear>
  );
}

/**
 * Mobile Money ⇅ cedi wallet ⇅ USDT and BTC, as a short vertical list.
 * The cedi wallet is the stop between the money on MoMo and the dollars in Kora.
 */
export function CediFlow() {
  const { colors } = useTheme();
  return (
    <View accessibilityLabel="Mobile Money, then your cedi wallet, then USDT and Bitcoin. Money can move both ways.">
      <Step
        delay={0}
        icon={<Ionicons name="phone-portrait-outline" size={24} color={colors.text} />}
        title="Mobile Money"
        line="MTN, Telecel or AT"
      />
      <Link delay={100} />
      <Step
        delay={160}
        isCurrent
        icon={<AssetIcon code="GHS" size={36} />}
        title="Cedi wallet"
        line="Your cedis in Kora"
      />
      <Link delay={260} />
      <Step
        delay={320}
        icon={
          <View className="flex-row items-center">
            <AssetIcon code="USDT" size={24} />
            <View className="-ml-2.5">
              <AssetIcon code="BTC" size={24} />
            </View>
          </View>
        }
        title="USDT and Bitcoin"
        line="Convert whenever you want"
      />
    </View>
  );
}
