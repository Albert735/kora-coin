import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { MOCK_USER } from "@/data/mock";
import { secureStorage } from "@/services/secureStorage";

/**
 * Who is signed in and how far they got through onboarding.
 * Saved on the phone so the app opens on Home next time. Demo only: nothing leaves the device.
 */

export type KycStatus = "not-started" | "pending" | "approved" | "rejected";

type Session = {
  isOnboarded: boolean;
  /** 9 local digits, e.g. "241234567". */
  phone: string;
  firstName: string;
  lastName: string;
  ghanaCardNumber: string;
  kycStatus: KycStatus;
};

type SessionValue = Session & {
  /** False until the saved session has loaded. Don't show screens before then. */
  isReady: boolean;
  hasPin: boolean;
  updateSession: (changes: Partial<Session>) => void;
  savePin: (pin: string) => Promise<void>;
  checkPin: (pin: string) => Promise<boolean>;
  /** Finishes onboarding; the app switches to the tabs. */
  completeOnboarding: () => void;
  /** Log In path: a returning demo user with an approved profile. */
  logInAsDemoUser: (phone: string) => void;
  /** Profile → Reset demo: clears everything and goes back to Welcome. */
  resetDemo: () => Promise<void>;
};

const STORAGE_KEY = "kora:session:v1";
const PIN_KEY = "kora_pin";

const EMPTY_SESSION: Session = {
  isOnboarded: false,
  phone: "",
  firstName: "",
  lastName: "",
  ghanaCardNumber: "",
  kycStatus: "not-started",
};

const SessionContext = createContext<SessionValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session>(EMPTY_SESSION);
  const [isReady, setIsReady] = useState(false);
  const [hasPin, setHasPin] = useState(false);

  // Load the saved session once.
  useEffect(() => {
    Promise.all([AsyncStorage.getItem(STORAGE_KEY), secureStorage.get(PIN_KEY)])
      .then(([raw, pin]) => {
        if (raw) setSession({ ...EMPTY_SESSION, ...(JSON.parse(raw) as Partial<Session>) });
        setHasPin(!!pin);
      })
      .catch(() => {})
      .finally(() => setIsReady(true));
  }, []);

  // Save after every change.
  useEffect(() => {
    if (isReady) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(session)).catch(() => {});
  }, [session, isReady]);

  const updateSession = useCallback((changes: Partial<Session>) => {
    setSession((current) => ({ ...current, ...changes }));
  }, []);

  const savePin = useCallback(async (pin: string) => {
    await secureStorage.set(PIN_KEY, pin).catch(() => {});
    setHasPin(true);
  }, []);

  const checkPin = useCallback(async (pin: string) => (await secureStorage.get(PIN_KEY).catch(() => null)) === pin, []);

  const completeOnboarding = useCallback(() => updateSession({ isOnboarded: true }), [updateSession]);

  const logInAsDemoUser = useCallback(
    (phone: string) =>
      updateSession({
        phone,
        firstName: MOCK_USER.firstName,
        lastName: MOCK_USER.lastName,
        kycStatus: "approved",
        isOnboarded: true,
      }),
    [updateSession],
  );

  const resetDemo = useCallback(async () => {
    await Promise.all([AsyncStorage.removeItem(STORAGE_KEY), secureStorage.remove(PIN_KEY)]).catch(() => {});
    setHasPin(false);
    setSession(EMPTY_SESSION);
  }, []);

  const value = useMemo<SessionValue>(
    () => ({
      ...session,
      isReady,
      hasPin,
      updateSession,
      savePin,
      checkPin,
      completeOnboarding,
      logInAsDemoUser,
      resetDemo,
    }),
    [session, isReady, hasPin, updateSession, savePin, checkPin, completeOnboarding, logInAsDemoUser, resetDemo],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const session = useContext(SessionContext);
  if (!session) throw new Error("useSession must be used inside SessionProvider");
  return session;
}
