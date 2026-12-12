import { router } from "expo-router";
import { View } from "react-native";

import { DemoModeBanner } from "@/components/feedback";
import { ScreenContainer } from "@/components/layout";
import { ActionTiles, AssetList, BalanceCard, HomeHeader, RecentTransactions } from "@/features/home";
import { useWallet } from "@/hooks/useWallet";

/** Home. Only arranges components; each piece lives in src/features/home. */
export default function HomeScreen() {
  const wallet = useWallet();

  return (
    <ScreenContainer hasTabBar>
      <HomeHeader
        firstName={wallet.user.firstName}
        fullName={`${wallet.user.firstName} ${wallet.user.lastName}`}
        onAvatarPress={() => router.navigate("/profile")}
      />
      <DemoModeBanner className="mt-4" />

      <View className="mt-5">
        <BalanceCard
          totalInUsdt={wallet.totalInUsdt}
          totalInCedis={wallet.totalInCedis}
          usdtRate={wallet.usdtRate}
          monthIn={wallet.monthIn}
          monthOut={wallet.monthOut}
          monthName={wallet.monthName}
        />
      </View>

      <View className="mt-3">
        <ActionTiles />
      </View>

      <View className="mt-3">
        <AssetList balances={wallet.balances} rates={wallet.rates} />
      </View>

      <View className="mt-3">
        <RecentTransactions transactions={wallet.transactions} onSeeAllPress={() => router.navigate("/activity")} />
      </View>
    </ScreenContainer>
  );
}
