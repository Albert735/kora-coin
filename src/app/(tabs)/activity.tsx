import { router } from "expo-router";
import { useMemo, useState } from "react";
import { View } from "react-native";

import { EmptyState } from "@/components/feedback";
import { ScreenContainer, ScreenHeader } from "@/components/layout";
import {
  ActivityFilterChips,
  filterTransactions,
  groupByDay,
  TransactionGroupCard,
  type ActivityFilter,
} from "@/features/activity";
import { useWallet } from "@/hooks/useWallet";

/** Activity (screens 42–43): every transaction, filtered and grouped by day. Tap one for its receipt. */
export default function ActivityScreen() {
  const { transactions } = useWallet();
  const [filter, setFilter] = useState<ActivityFilter>("all");

  const groups = useMemo(() => groupByDay(filterTransactions(transactions, filter)), [transactions, filter]);

  return (
    <ScreenContainer hasTabBar>
      <ScreenHeader eyebrow="All your" title="Activity" />

      <View className="mt-5">
        <ActivityFilterChips value={filter} onChange={setFilter} />
      </View>

      <View className="mt-5 gap-5">
        {groups.length === 0 ? (
          <EmptyState
            className="mt-10"
            title={filter === "all" ? "No transactions yet" : "Nothing here yet"}
            message={filter === "all" ? "When you send or receive money, it shows up here." : "Try another filter."}
          />
        ) : (
          groups.map((group) => (
            <TransactionGroupCard
              key={group.title}
              title={group.title}
              transactions={group.transactions}
              onTransactionPress={(tx) => router.push({ pathname: "/transaction/[id]", params: { id: tx.id } })}
            />
          ))
        )}
      </View>
    </ScreenContainer>
  );
}
