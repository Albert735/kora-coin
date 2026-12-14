import { router } from "expo-router";
import { useState } from "react";

import { ScreenContainer } from "@/components/layout";
import { Appear } from "@/components/motion";
import {
  ActionTiles,
  AssetList,
  BalanceCard,
  HomeHeader,
  RecentTransactions,
} from "@/features/home";
import { CediExplainerSheet, CediTipCard } from "@/features/cedi";
import { useNotifications } from "@/hooks/useNotifications";
import { useWallet } from "@/hooks/useWallet";
import { useSettings } from "@/store/SettingsProvider";

/** Home. Only arranges components; each piece lives in src/features/home. */
export default function HomeScreen() {
  const wallet = useWallet();
  const { cediTipSeen, updateSettings } = useSettings();
  const [isCediSheetOpen, setIsCediSheetOpen] = useState(false);
  const { unreadCount } = useNotifications();

  return (
    <ScreenContainer hasTabBar>
      <HomeHeader
        fullName={`${wallet.user.firstName} ${wallet.user.lastName}`}
        hasUnreadNotifications={unreadCount > 0}
        onNotificationsPress={() => router.push("/notifications")}
        onAvatarPress={() => router.navigate("/profile")}
      />

      <Appear delay={60} className="mt-5">
        <BalanceCard
          balances={wallet.balances}
          changeToday={wallet.changeToday}
          totalInUsdt={wallet.totalInUsdt}
          totalInCedis={wallet.totalInCedis}
          usdtRate={wallet.usdtRate}
          monthIn={wallet.monthIn}
          monthOut={wallet.monthOut}
          monthName={wallet.monthName}
        />
      </Appear>

      <Appear delay={160} className="mt-3">
        <ActionTiles
          onPress={(action) => {
            if (action === "send") router.push("/send");
            if (action === "receive") router.push("/receive");
            if (action === "add-money") router.push("/add-money");
            if (action === "cash-out") router.push("/cash-out");
          }}
        />
      </Appear>

      {cediTipSeen ? null : (
        <Appear delay={240} className="mt-3">
          <CediTipCard
            onOpen={() => setIsCediSheetOpen(true)}
            onDismiss={() => updateSettings({ cediTipSeen: true })}
          />
        </Appear>
      )}

      <Appear delay={260} className="mt-3">
        <AssetList
          balances={wallet.balances}
          changeToday={wallet.changeToday}
          rates={wallet.rates}
          onConvertPress={() => router.push("/convert")}
          onAssetPress={(code) =>
            router.push({ pathname: "/asset/[code]", params: { code } })
          }
        />
      </Appear>

      <Appear delay={360} className="mt-3">
        <RecentTransactions
          transactions={wallet.transactions}
          onSeeAllPress={() => router.navigate("/activity")}
          onTransactionPress={(tx) =>
            router.push({
              pathname: "/transaction/[id]",
              params: { id: tx.id },
            })
          }
        />
      </Appear>
      <CediExplainerSheet
        visible={isCediSheetOpen}
        onClose={() => {
          setIsCediSheetOpen(false);
          // Once read, the tip has done its job.
          updateSettings({ cediTipSeen: true });
        }}
      />
    </ScreenContainer>
  );
}
