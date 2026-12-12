import { View } from "react-native";

import { AppText, Card } from "@/components/ui";
import { TransactionRow } from "@/components/wallet";
import type { Transaction } from "@/types/wallet";

type TransactionGroupCardProps = {
  title: string;
  transactions: Transaction[];
  onTransactionPress: (transaction: Transaction) => void;
};

/** "Today" label above a card of transactions. */
export function TransactionGroupCard({ title, transactions, onTransactionPress }: TransactionGroupCardProps) {
  return (
    <View>
      <AppText variant="small" tone="secondary" className="mb-2 ml-1">
        {title}
      </AppText>
      <Card className="py-1">
        {transactions.map((tx, index) => (
          <TransactionRow
            key={tx.id}
            transaction={tx}
            onPress={() => onTransactionPress(tx)}
            className={index > 0 ? "border-t border-border" : undefined}
          />
        ))}
      </Card>
    </View>
  );
}
