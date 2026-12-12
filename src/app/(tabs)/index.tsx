import { router } from "expo-router";
import { View } from "react-native";

import { DemoModeBanner } from "@/components/feedback";
import { ScreenContainer } from "@/components/layout";
import {
  AssetCardList,
  BalanceCard,
  HomeHeader,
  QuickActions,
  RecentTransactions,
  SafetyNotice,
} from "@/features/home";
import { useWallet } from "@/hooks/useWallet";

/** Home (screen 13). Only arranges components; each piece lives in src/features/home. */
export default function HomeScreen() {
  const { user, balances, rates, transactions, totalInCedis, totalInUsdt, usdtRate } = useWallet();

  return (
    <ScreenContainer hasTabBar>
      <HomeHeader fullName={`${user.firstName} ${user.lastName}`} />
      <DemoModeBanner className="mt-4" />

      <View className="mt-4">
        <BalanceCard totalInUsdt={totalInUsdt} totalInCedis={totalInCedis} usdtRate={usdtRate} />
      </View>

      <View className="mt-6">
        <QuickActions />
      </View>

      <View className="mt-6">
        <AssetCardList balances={balances} rates={rates} />
      </View>

      <View className="mt-6">
        <SafetyNotice />
      </View>

      <View className="mt-6">
        <RecentTransactions transactions={transactions} onSeeAllPress={() => router.navigate("/activity")} />
      </View>
    </ScreenContainer>
  );
}
