import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { ASSETS, MOCK_BALANCES, MOCK_RATES, MOCK_TRANSACTIONS, MOMO_NETWORKS } from "@/data/mock";
import type { AssetCode, Balances, Contact, MomoRecipient, Rates, Transaction } from "@/types/wallet";
import { quoteConvert, quoteDeposit, quoteMomoSend } from "@/utils/fees";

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

type DepositInput = {
  /** Your own Mobile Money wallet. */
  wallet: MomoRecipient;
  /** Cedis taken from Mobile Money. */
  cedis: number;
  receiveAs: "GHS" | "USDT";
};

type ConvertInput = {
  from: AssetCode;
  to: AssetCode;
  amount: number;
  /** The quoted rate (units of `to` per 1 `from`) the user agreed to. */
  rate: number;
};

type CashOutInput = {
  wallet: MomoRecipient;
  asset: "GHS" | "USDT";
  amount: number;
};

type WalletValue = {
  isReady: boolean;
  balances: Balances;
  transactions: Transaction[];
  rates: Rates;
  send: (input: SendInput) => Promise<SendResult>;
  /** Starts an Add money: a pending deposit, waiting for approval on the MoMo phone. */
  startDeposit: (input: DepositInput) => Transaction;
  /** The MoMo prompt was approved (or declined): credit the wallet, or mark it failed. */
  finishDeposit: (id: string, approved: boolean) => void;
  cashOut: (input: CashOutInput) => Promise<SendResult>;
  convert: (input: ConvertInput) => Promise<SendResult>;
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
  const transactionsRef = useRef(transactions);
  transactionsRef.current = transactions;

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

  const startDeposit = useCallback(({ wallet, cedis, receiveAs }: DepositInput): Transaction => {
    const quote = quoteDeposit(cedis, receiveAs, MOCK_RATES);
    const transaction: Transaction = {
      id: `tx-${Date.now()}`,
      type: "deposit",
      status: "pending",
      title: `${MOMO_NETWORKS[wallet.network].name} deposit`,
      asset: receiveAs,
      amount: roundTo(quote.receive, ASSETS[receiveAs].decimals),
      fee: roundTo(receiveAs === "GHS" ? 0 : quote.feeCedis / quote.rate, 2),
      createdAt: new Date(),
      reference: makeReference(),
      momo: wallet,
      paidCedis: cedis,
      rate: receiveAs === "USDT" ? quote.rate : undefined,
    };
    setTransactions((current) => [transaction, ...current]);
    return transaction;
  }, []);

  const finishDeposit = useCallback((id: string, approved: boolean) => {
    const tx = transactionsRef.current.find((t) => t.id === id);
    if (!tx || tx.status !== "pending") return;
    // Mark it straight away in the ref so a second call can't credit twice.
    transactionsRef.current = transactionsRef.current.map((t) =>
      t.id === id ? { ...t, status: approved ? "completed" : "failed" } : t,
    );
    if (approved) {
      setBalances((b) => ({ ...b, [tx.asset]: roundTo(b[tx.asset] + tx.amount, ASSETS[tx.asset].decimals) }));
    }
    setTransactions((current) => current.map((t) => (t.id === id ? { ...t, status: approved ? "completed" : "failed" } : t)));
  }, []);

  const cashOut = useCallback(
    async ({ wallet, asset, amount }: CashOutInput): Promise<SendResult> => {
      await new Promise((resolve) => setTimeout(resolve, SEND_DELAY_MS));
      if (!(amount > 0)) return { ok: false, error: "Enter an amount" };
      const quote = quoteMomoSend(asset, amount, MOCK_RATES);
      const fee = roundTo(quote.fee, ASSETS[asset].decimals);
      if (amount + fee > balances[asset] + 1e-9) return { ok: false, error: "Not enough balance (including the fee)" };

      const transaction: Transaction = {
        id: `tx-${Date.now()}`,
        type: "cash-out",
        status: "completed",
        title: `Cash out to ${MOMO_NETWORKS[wallet.network].name}`,
        asset,
        amount,
        fee,
        createdAt: new Date(),
        reference: makeReference(),
        momo: wallet,
        receivedCedis: roundTo(quote.receiveCedis, 2),
        rate: quote.rate,
      };
      setBalances((current) => ({ ...current, [asset]: roundTo(current[asset] - amount - fee, ASSETS[asset].decimals) }));
      setTransactions((current) => [transaction, ...current]);
      return { ok: true, transaction };
    },
    [balances],
  );

  const convert = useCallback(
    async ({ from, to, amount, rate }: ConvertInput): Promise<SendResult> => {
      await new Promise((resolve) => setTimeout(resolve, SEND_DELAY_MS));
      if (from === to) return { ok: false, error: "Pick two different assets" };
      if (!(amount > 0)) return { ok: false, error: "Enter an amount" };
      if (amount > balances[from] + 1e-9) return { ok: false, error: `Not enough ${ASSETS[from].unit || "GH₵"}` };

      const quote = quoteConvert(amount, rate);
      const receive = roundTo(quote.receive, ASSETS[to].decimals);
      const transaction: Transaction = {
        id: `tx-${Date.now()}`,
        type: "converted",
        status: "completed",
        title: `${ASSETS[from].unit || "GH₵"} to ${ASSETS[to].unit || "GH₵"}`,
        asset: from,
        amount,
        fee: roundTo(quote.fee, ASSETS[from].decimals),
        createdAt: new Date(),
        reference: makeReference(),
        toAsset: to,
        toAmount: receive,
        rate,
      };
      setBalances((current) => ({
        ...current,
        [from]: roundTo(current[from] - amount, ASSETS[from].decimals),
        [to]: roundTo(current[to] + receive, ASSETS[to].decimals),
      }));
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
    () => ({
      isReady,
      balances,
      transactions,
      rates: MOCK_RATES,
      send,
      startDeposit,
      finishDeposit,
      cashOut,
      convert,
      getTransaction,
      hasSentTo,
      resetWallet,
    }),
    [isReady, balances, transactions, send, startDeposit, finishDeposit, cashOut, convert, getTransaction, hasSentTo, resetWallet],
  );

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}

export function useWalletStore() {
  const wallet = useContext(WalletContext);
  if (!wallet) throw new Error("useWalletStore must be used inside WalletProvider");
  return wallet;
}
