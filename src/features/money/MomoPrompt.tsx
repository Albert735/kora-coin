import { ActivityIndicator, View } from "react-native";

import { AppText, Card, IconCircle } from "@/components/ui";
import { MOMO_NETWORKS } from "@/data/mock";
import { useTheme } from "@/theme";
import type { MomoNetwork } from "@/types/wallet";
import { maskPhone } from "@/utils/phone";

type MomoPromptProps = {
  network: MomoNetwork;
  phone: string;
  amountText: string;
  secondsLeft: number;
};

const STEPS = ["A payment prompt pops up on your phone", "Check the amount and enter your MoMo PIN", "We'll add the money as soon as it's approved"];

/** "Approve on your phone": what to do with the Mobile Money prompt, and a countdown. */
export function MomoPrompt({ network, phone, amountText, secondsLeft }: MomoPromptProps) {
  const { colors } = useTheme();
  const networkName = MOMO_NETWORKS[network].name;

  return (
    <View className="items-center">
      <IconCircle icon="phone-portrait-outline" size={72} />
      <AppText weight="light" className="mt-6 text-center" style={{ fontSize: 30, lineHeight: 36, letterSpacing: -0.7 }}>
        Approve on your phone
      </AppText>
      <AppText tone="secondary" className="mt-2 text-center">
        {networkName} is sending a prompt for {amountText} to {maskPhone(phone)}.
      </AppText>

      <Card className="mt-8 w-full">
        {STEPS.map((step, index) => (
          <View key={step} className={index > 0 ? "flex-row items-center gap-3 border-t border-border py-3" : "flex-row items-center gap-3 py-3"}>
            <View className="h-7 w-7 items-center justify-center rounded-full bg-card-raised">
              <AppText variant="small" weight="medium">
                {index + 1}
              </AppText>
            </View>
            <AppText className="flex-1">{step}</AppText>
          </View>
        ))}
      </Card>

      <View className="mt-6 flex-row items-center gap-2">
        <ActivityIndicator color={colors.accent} />
        <AppText tone="secondary" numeric>
          Waiting for approval · 0:{String(Math.max(secondsLeft, 0)).padStart(2, "0")}
        </AppText>
      </View>
      <AppText variant="caption" tone="faint" className="mt-2 text-center">
        Demo: it approves itself. Never share your MoMo PIN with anyone.
      </AppText>
    </View>
  );
}
