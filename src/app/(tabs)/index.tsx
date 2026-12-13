import { router } from "expo-router";
import { View } from "react-native";

import { ScreenContainer } from "@/components/layout";
import { ActionTiles, AssetList, BalanceCard, HomeHeader, RecentTransactions } from "@/features/home";
import { useNotifications } from "@/hooks/useNotifications";
import { useWallet } from "@/hooks/useWallet";

/** Home. Only arranges components; each piece lives in src/features/home. */
export default function HomeScreen() {
  const wallet = useWallet();
  const { unreadCount } = useNotifications();

  return (
    <ScreenContainer hasTabBar>
      <HomeHeader
        fullName={`${wallet.user.firstName} ${wallet.user.lastName}`}
        hasUnreadNotifications={unreadCount > 0}
        onNotificationsPress={() => router.push("/notifications")}
        onAvatarPress={() => router.navigate("/profile")}
      />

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
        <ActionTiles
          onPress={(action) => {
            if (action === "send") router.push("/send");
            if (action === "receive") router.push("/receive");
            if (action === "add-money") router.push("/add-money");
            if (action === "cash-out") router.push("/cash-out");
          }}
        />
      </View>

      <View className="mt-3">
        <AssetList
          balances={wallet.balances}
          rates={wallet.rates}
          onConvertPress={() => router.push("/convert")}
          onAssetPress={(code) => router.push({ pathname: "/convert", params: { from: code } })}
        />
      </View>

      <View className="mt-3">
        <RecentTransactions
          transactions={wallet.transactions}
          onSeeAllPress={() => router.navigate("/activity")}
          onTransactionPress={(tx) => router.push({ pathname: "/transaction/[id]", params: { id: tx.id } })}
        />
      </View>
    </ScreenContainer>
  );
}
