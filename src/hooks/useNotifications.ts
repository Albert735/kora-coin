import { useMemo } from "react";

import { useNotificationsStore } from "@/store/NotificationsProvider";
import { useSettings } from "@/store/SettingsProvider";
import { useWalletStore } from "@/store/WalletProvider";
import type { AppNotification } from "@/types/notification";
import type { Transaction } from "@/types/wallet";
import { formatAssetAmount, formatCedis } from "@/utils/formatCurrency";

/** Turns a transaction into a money notification. Pending ones wait until they finish. */
function fromTransaction(tx: Transaction): AppNotification | null {
  if (tx.status === "pending") return null;
  const amount = formatAssetAmount(tx.amount, tx.asset);
  const failed = tx.status === "failed";
  const base = { id: `tx-${tx.id}`, kind: "money" as const, createdAt: tx.createdAt, link: { pathname: "/transaction/[id]" as const, params: { id: tx.id } } };

  switch (tx.type) {
    case "received":
      return { ...base, title: "Money received", body: `${amount} from ${tx.title}` };
    case "sent":
      return { ...base, title: failed ? "Transfer failed" : `Sent to ${tx.title}`, body: failed ? `${amount} to ${tx.title} wasn't sent` : amount };
    case "sent-momo":
      return {
        ...base,
        title: failed ? "Mobile Money transfer failed" : "Sent to Mobile Money",
        body: `${tx.receivedCedis ? formatCedis(tx.receivedCedis) : amount} to ${tx.title}`,
      };
    case "deposit":
      return {
        ...base,
        title: failed ? "Money not added" : "Money added",
        body: failed ? `${tx.title} was cancelled or declined` : `${tx.paidCedis ? formatCedis(tx.paidCedis) : amount} from ${tx.title}`,
      };
    case "cash-out":
      return {
        ...base,
        title: failed ? "Cash out failed" : "Cash out complete",
        body: `${tx.receivedCedis ? formatCedis(tx.receivedCedis) : amount} · ${tx.title}`,
      };
    case "converted":
      return {
        ...base,
        title: "Conversion complete",
        body: tx.toAsset && tx.toAmount !== undefined ? `${amount} → ${formatAssetAmount(tx.toAmount, tx.toAsset)}` : amount,
      };
    default:
      return null;
  }
}

/**
 * Everything for the bell and the Notifications screen: newest first,
 * with the kinds the person switched off left out.
 */
export function useNotifications() {
  const { events, readIds, markRead, notify } = useNotificationsStore();
  const { transactions } = useWalletStore();
  const { notifyMoney, notifyPriceAlerts, notifyNews } = useSettings();

  return useMemo(() => {
    const shown = { money: notifyMoney, price: notifyPriceAlerts, news: notifyNews, security: true, account: true };
    const all = [...events, ...transactions.map(fromTransaction).filter((n): n is AppNotification => n !== null)]
      .filter((n) => shown[n.kind])
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .map((n) => ({ ...n, isRead: readIds.has(n.id) }));
    const unreadCount = all.filter((n) => !n.isRead).length;
    return {
      notifications: all,
      unreadCount,
      markRead,
      markAllRead: () => markRead(all.map((n) => n.id)),
      notify,
    };
  }, [events, transactions, readIds, notifyMoney, notifyPriceAlerts, notifyNews, markRead, notify]);
}
