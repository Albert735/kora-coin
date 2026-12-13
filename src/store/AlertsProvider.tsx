import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import type { PairId } from "@/data/mock";

/** "Tell me when BTC/GH₵ goes above GH₵ 1,700,000." Saved on the phone. Demo: no real notifications yet. */
export type PriceAlert = {
  id: string;
  pair: PairId;
  direction: "above" | "below";
  price: number;
  createdAt: string;
};

type AlertsValue = {
  alerts: PriceAlert[];
  addAlert: (alert: Omit<PriceAlert, "id" | "createdAt">) => void;
  removeAlert: (id: string) => void;
  clearAlerts: () => Promise<void>;
};

const STORAGE_KEY = "kora:alerts:v1";
const AlertsContext = createContext<AlertsValue | null>(null);

export function AlertsProvider({ children }: { children: ReactNode }) {
  const [alerts, setAlerts] = useState<PriceAlert[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => raw && setAlerts(JSON.parse(raw) as PriceAlert[]))
      .catch(() => {})
      .finally(() => setIsReady(true));
  }, []);

  useEffect(() => {
    if (isReady) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(alerts)).catch(() => {});
  }, [alerts, isReady]);

  const addAlert = useCallback((alert: Omit<PriceAlert, "id" | "createdAt">) => {
    setAlerts((current) => [{ ...alert, id: `al-${Date.now()}`, createdAt: new Date().toISOString() }, ...current]);
  }, []);

  const removeAlert = useCallback((id: string) => setAlerts((current) => current.filter((a) => a.id !== id)), []);

  const clearAlerts = useCallback(async () => {
    await AsyncStorage.removeItem(STORAGE_KEY).catch(() => {});
    setAlerts([]);
  }, []);

  const value = useMemo(() => ({ alerts, addAlert, removeAlert, clearAlerts }), [alerts, addAlert, removeAlert, clearAlerts]);
  return <AlertsContext.Provider value={value}>{children}</AlertsContext.Provider>;
}

export function useAlerts() {
  const value = useContext(AlertsContext);
  if (!value) throw new Error("useAlerts must be used inside AlertsProvider");
  return value;
}
