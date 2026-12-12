import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { ASSETS, MOCK_BALANCES, MOCK_RATES, MOCK_TRANSACTIONS } from "@/data/mock";
import type { AssetCode, Balances, Contact, MomoRecipient, Rates, Transaction } from "@/types/wallet";
import { quoteMomoSend } from "@/utils/fees";

/**
 * The demo wallet: balances and transaction history, saved on the phone.
 * Sending updates the numbers instantly. Test funds only: nothing touches real money or a blockchain.
 */

/** Where the money goes: another Kora Coin user, or someone's Mobile Money wallet. */
export type SendRecipient = { kind: "kora"; contact: Contact } | { kind: "momo"; wallet: MomoRecipient };

type SendInput = {
  asset: AssetCode;
  amount: number;
  recipient: SendRecipient;
  note?: string;
};

type SendResult = { ok: true; transaction: Transaction } | { ok: false; error: string };

type WalletValue = {
  isReady: boolean;
  balances: Balances;
  transactions: Transaction[];
  rates: Rates;
  send: (input: SendInput) => Promise<SendResult>;
  getTransaction: (id: string) => Transaction | undefined;
  /** True if you have sent to this person or wallet before (used for the first-time warning). */
  hasSentTo: (recipient: SendRecipient) => boolean;
  /** Back to the starting balances and history (Profile → Reset demo). */
  resetWallet: () => Promise<void>;
};

const STORAGE_KEY = "kora:wallet:v1";

/** Pretend network time, so the confirm button shows its loading state. */
const SEND_DELAY_MS = 900;

type StoredWallet = {
  balances: Balances;
  transactions: (Omit<Transaction, "createdAt"> & { createdAt: string })[];
};

function makeReference() {
  return "KC-" + Math.random().toString(36).slice(2, 10).toUpperCase();
}

function roundTo(value: number, decimals: number) {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

const WalletContext = createContext<WalletValue | null>(null);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [balances, setBalances] = useState<Balances>(MOCK_BALANCES);
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [isReady, setIsReady] = useState(false);

  // Load the saved wallet once.
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!raw) return;
        const saved = JSON.parse(raw) as StoredWallet;
        setBalances(saved.balances);
        setTransactions(saved.transactions.map((tx) => ({ ...tx, createdAt: new Date(tx.createdAt) })));
      })
      .catch(() => {})
      .finally(() => setIsReady(true));
  }, []);

  // Save after every change.
  useEffect(() => {
    if (!isReady) return;
    const stored: StoredWallet = {
      balances,
      transactions: transactions.map((tx) => ({ ...tx, createdAt: tx.createdAt.toISOString() })),
    };
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(stored)).catch(() => {});
  }, [balances, transactions, isReady]);

  const send = useCallback(
    async ({ asset, amount, recipient, note }: SendInput): Promise<SendResult> => {
      await new Promise((resolve) => setTimeout(resolve, SEND_DELAY_MS));
      if (!(amount > 0)) return { ok: false, error: "Enter an amount to send" };

      const base = {
        id: `tx-${Date.now()}`,
        status: "completed" as const,
        asset,
        amount,
        createdAt: new Date(),
        reference: makeReference(),
        note: note?.trim() || undefined,
      };

      let transaction: Transaction;
      if (recipient.kind === "kora") {
        // Transfers between Kora Coin users are free.
        transaction = { ...base, type: "sent", title: recipient.contact.name, fee: 0, counterparty: recipient.contact };
      } else {
        const quote = quoteMomoSend(asset, amount, MOCK_RATES);
        transaction = {
          ...base,
          type: "sent-momo",
          title: recipient.wallet.registeredName,
          fee: roundTo(quote.fee, ASSETS[asset].decimals),
          momo: recipient.wallet,
          receivedCedis: roundTo(quote.receiveCedis, 2),
          rate: quote.rate,
        };
      }

      const totalDebit = transaction.amount + transaction.fee;
      if (totalDebit > balances[asset] + 1e-9) return { ok: false, error: "Not enough balance (including the fee)" };

      setBalances((current) => ({ ...current, [asset]: roundTo(current[asset] - totalDebit, ASSETS[asset].decimals) }));
      setTransactions((current) => [transaction, ...current]);
      return { ok: true, transaction };
    },
    [balances],
  );

  const getTransaction = useCallback((id: string) => transactions.find((tx) => tx.id === id), [transactions]);

  const hasSentTo = useCallback(
    (recipient: SendRecipient) =>
      transactions.some((tx) =>
        recipient.kind === "kora"
          ? tx.type === "sent" && tx.counterparty?.id === recipient.contact.id
          : tx.type === "sent-momo" && tx.momo?.phone === recipient.wallet.phone,
      ),
    [transactions],
  );

  const resetWallet = useCallback(async () => {
    await AsyncStorage.removeItem(STORAGE_KEY).catch(() => {});
    setBalances(MOCK_BALANCES);
    setTransactions(MOCK_TRANSACTIONS);
  }, []);

  const value = useMemo<WalletValue>(
    () => ({ isReady, balances, transactions, rates: MOCK_RATES, send, getTransaction, hasSentTo, resetWallet }),
    [isReady, balances, transactions, send, getTransaction, hasSentTo, resetWallet],
  );

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}

export function useWalletStore() {
  const wallet = useContext(WalletContext);
  if (!wallet) throw new Error("useWalletStore must be used inside WalletProvider");
  return wallet;
}
