import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { MOCK_RATES } from "@/data/mock";
import type { AppNotification } from "@/types/notification";
import { formatPairPriceShort } from "@/utils/formatPrice";

/**
 * Notifications that aren't transactions: security events, price news, account messages.
 * (Money notifications are made from the transaction history in useNotifications.)
 * Also remembers which notifications have been read. Saved on the phone.
 */

type Saved = { events: (Omit<AppNotification, "createdAt"> & { createdAt: string })[]; readIds: string[] };

type NotificationsValue = {
  events: AppNotification[];
  readIds: Set<string>;
  notify: (event: Omit<AppNotification, "id" | "createdAt">) => void;
  markRead: (ids: string[]) => void;
  clearNotifications: () => Promise<void>;
};

const STORAGE_KEY = "kora:notifications:v1";
const MINUTE = 60_000;

/** What a new wallet starts with. */
function starterEvents(now = Date.now()): AppNotification[] {
  return [
    {
      id: "n-welcome",
      kind: "account",
      title: "Welcome to Kora Coin",
      body: "Your wallet is ready. Everything here uses test funds only.",
      createdAt: new Date(now - 5 * MINUTE),
    },
    {
      id: "n-btc-down",
      kind: "price",
      title: `Bitcoin is ${MOCK_RATES.change24h.BTC < 0 ? "down" : "up"} ${Math.abs(MOCK_RATES.change24h.BTC)}% today`,
      body: `BTC / GH₵ is around ${formatPairPriceShort({ quote: "GHS" }, MOCK_RATES.priceInCedis.BTC)}. Tap to see the chart.`,
      createdAt: new Date(now - 2 * 60 * MINUTE),
      link: { pathname: "/markets/[pair]", params: { pair: "BTC-GHS" } },
    },
    {
      id: "n-safety",
      kind: "security",
      title: "Stay safe",
      body: "Kora Coin staff will never ask for your PIN or a verification code.",
      createdAt: new Date(now - 26 * 60 * MINUTE),
      link: { pathname: "/settings/security" },
    },
    {
      id: "n-momo-offer",
      kind: "news",
      title: "Pay any MoMo wallet from USDT",
      body: "Send to MTN, Telecel or AT Money for a 1% fee. The name is checked before you pay.",
      createdAt: new Date(now - 3 * 24 * 60 * MINUTE),
      link: { pathname: "/send" },
    },
  ];
}

const NotificationsContext = createContext<NotificationsValue | null>(null);

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<AppNotification[]>([]);
  const [readIds, setReadIds] = useState<Set<string>>(new Set());
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!raw) return setEvents(starterEvents());
        const saved = JSON.parse(raw) as Saved;
        setEvents(saved.events.map((e) => ({ ...e, createdAt: new Date(e.createdAt) })));
        setReadIds(new Set(saved.readIds));
      })
      .catch(() => setEvents(starterEvents()))
      .finally(() => setIsReady(true));
  }, []);

  useEffect(() => {
    if (!isReady) return;
    const saved: Saved = {
      events: events.map((e) => ({ ...e, createdAt: e.createdAt.toISOString() })),
      readIds: [...readIds],
    };
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(saved)).catch(() => {});
  }, [events, readIds, isReady]);

  const notify = useCallback((event: Omit<AppNotification, "id" | "createdAt">) => {
    setEvents((current) => [{ ...event, id: `n-${Date.now()}`, createdAt: new Date() }, ...current]);
  }, []);

  const markRead = useCallback((ids: string[]) => {
    setReadIds((current) => {
      if (ids.every((id) => current.has(id))) return current;
      const next = new Set(current);
      ids.forEach((id) => next.add(id));
      return next;
    });
  }, []);

  const clearNotifications = useCallback(async () => {
    await AsyncStorage.removeItem(STORAGE_KEY).catch(() => {});
    setEvents(starterEvents());
    setReadIds(new Set());
  }, []);

  const value = useMemo(
    () => ({ events, readIds, notify, markRead, clearNotifications }),
    [events, readIds, notify, markRead, clearNotifications],
  );
  return <NotificationsContext.Provider value={value}>{children}</NotificationsContext.Provider>;
}

export function useNotificationsStore() {
  const value = useContext(NotificationsContext);
  if (!value) throw new Error("useNotificationsStore must be used inside NotificationsProvider");
  return value;
}
