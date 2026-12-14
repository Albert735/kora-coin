import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { View } from "react-native";

import { EmptyState, ErrorState } from "@/components/feedback";
import { ScreenContainer, SectionHeader, TopBar } from "@/components/layout";
import { Appear, PopIn } from "@/components/motion";
import { AppText, Card } from "@/components/ui";
import { AssetIcon } from "@/components/wallet";
import { ASSET_NAMES, ASSET_ORDER, MARKET_PAIRS } from "@/data/mock";
import { groupByDay, TransactionGroupCard } from "@/features/activity";
import { CediExplainerSheet, CediFlow } from "@/features/cedi";
import {
  AboutAsset,
  AssetActions,
  AssetBalance,
  AssetPriceCard,
  type AssetAction,
} from "@/features/asset";
import { useWallet } from "@/hooks/useWallet";
import type { AssetCode } from "@/types/wallet";

/** Asset details (screens 15–16): balance, actions, price chart (crypto), about, and this asset's history. */
export default function AssetDetailsScreen() {
  const { code: codeParam } = useLocalSearchParams<{ code: string }>();
  const code = ASSET_ORDER.find((c) => c === codeParam?.toUpperCase()) as
    AssetCode | undefined;
  const { balances, rates, transactions, changeToday } = useWallet();
  const [isCediSheetOpen, setIsCediSheetOpen] = useState(false);

  const history = useMemo(
    () =>
      code
        ? groupByDay(
            transactions.filter(
              (tx) => tx.asset === code || tx.toAsset === code,
            ),
          )
        : [],
    [transactions, code],
  );

  if (!code) {
    return (
      <ScreenContainer>
        <TopBar title="Asset" />
        <ErrorState
          title="We couldn't find that asset"
          actionLabel="Back to Home"
          onRetry={() => router.replace("/")}
          className="mt-16"
        />
      </ScreenContainer>
    );
  }

  const name = ASSET_NAMES[code];
  const pair = MARKET_PAIRS.find((p) => p.base === code && p.quote === "GHS");
  const openSend = () =>
    router.push({ pathname: "/send", params: { asset: code } });
  const openConvert = () =>
    router.push({ pathname: "/convert", params: { from: code } });

  const actions: AssetAction[] =
    code === "GHS"
      ? [
          {
            id: "add",
            label: "Add",
            icon: "add",
            onPress: () => router.push("/add-money"),
          },
          { id: "send", label: "Send", icon: "arrow-up", onPress: openSend },
          {
            id: "convert",
            label: "Convert",
            icon: "swap-horizontal",
            onPress: openConvert,
          },
          {
            id: "cash-out",
            label: "Cash out",
            icon: "business-outline",
            onPress: () => router.push("/cash-out"),
          },
        ]
      : [
          { id: "send", label: "Send", icon: "arrow-up", onPress: openSend },
          {
            id: "receive",
            label: "Receive",
            icon: "arrow-down",
            onPress: () => router.push("/receive"),
          },
          {
            id: "convert",
            label: "Convert",
            icon: "swap-horizontal",
            onPress: openConvert,
          },
          ...(code === "USDT"
            ? [
                {
                  id: "cash-out",
                  label: "Cash out",
                  icon: "business-outline" as const,
                  onPress: () => router.push("/cash-out"),
                },
              ]
            : []),
        ];

  return (
    <ScreenContainer>
      <TopBar title={name} />

      <View className="mt-6 items-center">
        <PopIn from={0.4}>
          <AssetIcon code={code} size={64} />
        </PopIn>
      </View>

      <Appear delay={120} className="mt-4">
        <AssetBalance
          code={code}
          balance={balances[code]}
          priceInCedis={rates.priceInCedis[code]}
          change24h={rates.change24h[code]}
          changeToday={changeToday[code]}
        />
      </Appear>

      <View className="mt-7">
        <AssetActions actions={actions} />
      </View>

      {pair ? (
        <Appear delay={380} className="mt-7">
          <AssetPriceCard
            pair={pair}
            onOpenMarkets={() =>
              router.push({
                pathname: "/markets/[pair]",
                params: { pair: pair.id },
              })
            }
          />
        </Appear>
      ) : null}

      {code === "GHS" ? (
        <Appear delay={380} className="mt-7">
          <Card>
            <SectionHeader title="How your cedi wallet works" />
            <View className="mt-5">
              <CediFlow />
            </View>
            <AppText
              tone="accent"
              weight="medium"
              className="mt-5 text-center"
              accessibilityRole="button"
              onPress={() => setIsCediSheetOpen(true)}
            >
              Why a cedi wallet if I have MoMo?
            </AppText>
          </Card>
        </Appear>
      ) : null}

      <Appear delay={460} className="mt-3">
        <AboutAsset code={code} />
      </Appear>

      <Appear delay={540} className="mt-6">
        <AppText variant="heading" className="mb-3">
          {name} activity
        </AppText>
        {history.length === 0 ? (
          <EmptyState
            title={`No ${name} activity yet`}
            message={
              code === "GHS"
                ? "Add money to get started."
                : `Convert or receive ${code} and it shows up here.`
            }
          />
        ) : (
          <View className="gap-5">
            {history.map((group) => (
              <TransactionGroupCard
                key={group.title}
                title={group.title}
                transactions={group.transactions}
                onTransactionPress={(tx) =>
                  router.push({
                    pathname: "/transaction/[id]",
                    params: { id: tx.id },
                  })
                }
              />
            ))}
          </View>
        )}
      </Appear>
      <CediExplainerSheet
        visible={isCediSheetOpen}
        onClose={() => setIsCediSheetOpen(false)}
      />
    </ScreenContainer>
  );
}
