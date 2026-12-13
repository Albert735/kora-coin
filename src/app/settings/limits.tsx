import { router } from "expo-router";
import { View } from "react-native";

import { NoticeBox } from "@/components/feedback";
import { ScreenContainer, SectionHeader, TopBar } from "@/components/layout";
import { AppText, Card, DetailRows } from "@/components/ui";
import { ACCOUNT_LIMITS, LimitMeter, spentSoFar } from "@/features/profile";
import { useWallet } from "@/hooks/useWallet";
import { useSession } from "@/store/SessionProvider";
import { formatCedis } from "@/utils/formatCurrency";
import { MOMO_LIMITS } from "@/utils/fees";

/** Limits: how much can go out per day and month, what's been used, and per-transfer limits. */
export default function LimitsScreen() {
  const { transactions, rates } = useWallet();
  const { kycStatus } = useSession();
  const isVerified = kycStatus === "approved";
  const limits = isVerified ? ACCOUNT_LIMITS.verified : ACCOUNT_LIMITS.unverified;
  const spent = spentSoFar(transactions, rates);
  // "GH₵ 5 – 10,000": whole cedis keep these on one line.
  const momoRange = `${formatCedis(MOMO_LIMITS.min, 0)} – ${MOMO_LIMITS.max.toLocaleString("en-US")}`;
  const month = new Date().toLocaleDateString("en-GB", { month: "long" });

  return (
    <ScreenContainer>
      <TopBar title="Limits" />

      <AppText tone="secondary" className="mt-5">
        Money you send, pay to Mobile Money or cash out counts towards these limits. Converting doesn't.
      </AppText>

      <Card className="mt-5 py-1">
        <LimitMeter label="Today" used={spent.today} limit={limits.daily} resetsText="Resets at midnight" />
        <View className="border-t border-border" />
        <LimitMeter label={month} used={spent.month} limit={limits.monthly} resetsText="Resets on the 1st" />
      </Card>

      <Card className="mt-3">
        <SectionHeader title="Per transfer" />
        <View className="mt-2">
          <DetailRows
            rows={[
              { label: "Kora Coin user", value: `Up to ${formatCedis(limits.daily, 0)}` },
              { label: "Mobile Money", value: momoRange },
              { label: "Add money", value: momoRange },
              { label: "Cash out", value: momoRange },
            ]}
          />
        </View>
      </Card>

      <NoticeBox
        tone="info"
        className="mt-3"
        message={
          isVerified
            ? "Your account is verified with your Ghana Card. Need higher limits for a business? Contact support."
            : "Finish verifying your Ghana Card to raise your limits."
        }
      />
      <AppText variant="small" tone="accent" className="mt-4 text-center" onPress={() => router.push("/settings/help")}>
        Questions about limits? Get help
      </AppText>
    </ScreenContainer>
  );
}
