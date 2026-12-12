import { View } from "react-native";

import { EmptyState } from "@/components/feedback";
import { SectionHeader } from "@/components/layout";
import { TransactionRow } from "@/components/wallet";
import type { Transaction } from "@/types/wallet";

type RecentTransactionsProps = {
  transactions: Transaction[];
  /** How many to show. Defaults to 3, as in the design. */
  limit?: number;
  onSeeAllPress?: () => void;
  onTransactionPress?: (transaction: Transaction) => void;
};

/** "Recent" section on Home: the latest few transactions with a See all link. */
export function RecentTransactions({ transactions, limit = 3, onSeeAllPress, onTransactionPress }: RecentTransactionsProps) {
  const recent = transactions.slice(0, limit);

  return (
    <View>
      <SectionHeader title="Recent" actionLabel="See all" onActionPress={onSeeAllPress} />
      <View className="mt-3 overflow-hidden rounded-card border border-border bg-surface">
        {recent.length === 0 ? (
          <EmptyState title="No transactions yet" message="Add money to get started." />
        ) : (
          recent.map((tx, index) => (
            <TransactionRow
              key={tx.id}
              transaction={tx}
              showDivider={index > 0}
              onPress={() => onTransactionPress?.(tx)}
            />
          ))
        )}
      </View>
    </View>
  );
}
