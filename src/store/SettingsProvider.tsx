import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

/** Choices from Profile: security, notifications and display. Saved on the phone. */
export type Settings = {
  /** Ask for the PIN (or Face ID / fingerprint) when the app opens or comes back after a minute. */
  lockOnOpen: boolean;
  /** Use Face ID / fingerprint instead of typing the PIN, where the phone supports it. */
  biometricUnlock: boolean;
  /** Home opens with balances hidden (••••). */
  hideBalances: boolean;
  /** What the Home balance card totals in: USDT (dollar value) or cedis. */
  balanceCurrency: "USDT" | "GHS";
  notifyMoney: boolean;
  notifyPriceAlerts: boolean;
  notifyNews: boolean;
  /** The one-time Home tip about the cedi wallet has been closed. */
  cediTipSeen: boolean;
  /** Optional, for receipts. Not verified in the demo. */
  email: string;
};

const DEFAULTS: Settings = {
  lockOnOpen: true,
  biometricUnlock: false,
  hideBalances: false,
  cediTipSeen: false,
  balanceCurrency: "USDT",
  notifyMoney: true,
  notifyPriceAlerts: true,
  notifyNews: false,
  email: "",
};

type SettingsValue = Settings & {
  isReady: boolean;
  updateSettings: (changes: Partial<Settings>) => void;
  resetSettings: () => Promise<void>;
};

const STORAGE_KEY = "kora:settings:v1";
const SettingsContext = createContext<SettingsValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULTS);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => raw && setSettings({ ...DEFAULTS, ...(JSON.parse(raw) as Partial<Settings>) }))
      .catch(() => {})
      .finally(() => setIsReady(true));
  }, []);

  useEffect(() => {
    if (isReady) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(settings)).catch(() => {});
  }, [settings, isReady]);

  const updateSettings = useCallback((changes: Partial<Settings>) => setSettings((current) => ({ ...current, ...changes })), []);

  const resetSettings = useCallback(async () => {
    await AsyncStorage.removeItem(STORAGE_KEY).catch(() => {});
    setSettings(DEFAULTS);
  }, []);

  const value = useMemo(
    () => ({ ...settings, isReady, updateSettings, resetSettings }),
    [settings, isReady, updateSettings, resetSettings],
  );
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const value = useContext(SettingsContext);
  if (!value) throw new Error("useSettings must be used inside SettingsProvider");
  return value;
}
