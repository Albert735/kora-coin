import { View } from "react-native";

import { EmptyState } from "@/components/feedback";
import { SectionHeader } from "@/components/layout";
import { Card } from "@/components/ui";
import { TransactionRow } from "@/components/wallet";
import type { Transaction } from "@/types/wallet";

type RecentTransactionsProps = {
  transactions: Transaction[];
  /** How many to show. Defaults to 3. */
  limit?: number;
  onSeeAllPress?: () => void;
  onTransactionPress?: (transaction: Transaction) => void;
};

/** "Recent" card on Home: the latest few transactions with an orange See all link. */
export function RecentTransactions({ transactions, limit = 3, onSeeAllPress, onTransactionPress }: RecentTransactionsProps) {
  const recent = transactions.slice(0, limit);

  return (
    <Card>
      <SectionHeader title="Recent" actionLabel="See all" onActionPress={onSeeAllPress} />
      <View className="mt-1">
        {recent.length === 0 ? (
          <EmptyState title="No transactions yet" message="Add money to get started." />
        ) : (
          recent.map((tx) => <TransactionRow key={tx.id} transaction={tx} onPress={() => onTransactionPress?.(tx)} />)
        )}
      </View>
    </Card>
  );
}
