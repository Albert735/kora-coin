import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { MOCK_USER } from "@/data/mock";
import { deleteAvatarPhoto, newAvatarSeed } from "@/services/avatar";
import { secureStorage } from "@/services/secureStorage";
import type { AvatarImage } from "@/types/avatar";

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
  /** Picked at random when the account is made; changed in Personal information. */
  avatar: AvatarImage | null;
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
  /** New picture (generated face or photo). An old photo we saved is deleted. */
  setAvatar: (avatar: AvatarImage) => void;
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
  avatar: null,
};

/** A random generated face, for a new account. */
const randomAvatar = (): AvatarImage => ({
  kind: "generated",
  seed: newAvatarSeed(),
});

const SessionContext = createContext<SessionValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session>(EMPTY_SESSION);
  const [isReady, setIsReady] = useState(false);
  const [hasPin, setHasPin] = useState(false);

  // Load the saved session once.
  useEffect(() => {
    Promise.all([AsyncStorage.getItem(STORAGE_KEY), secureStorage.get(PIN_KEY)])
      .then(([raw, pin]) => {
        if (raw) {
          const saved = {
            ...EMPTY_SESSION,
            ...(JSON.parse(raw) as Partial<Session>),
          };
          // Accounts made before avatars existed get one now.
          if (saved.isOnboarded && !saved.avatar) saved.avatar = randomAvatar();
          setSession(saved);
        }
        setHasPin(!!pin);
      })
      .catch(() => {})
      .finally(() => setIsReady(true));
  }, []);

  // Save after every change.
  useEffect(() => {
    if (isReady)
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(session)).catch(
        () => {},
      );
  }, [session, isReady]);

  const updateSession = useCallback((changes: Partial<Session>) => {
    setSession((current) => ({ ...current, ...changes }));
  }, []);

  const savePin = useCallback(async (pin: string) => {
    await secureStorage.set(PIN_KEY, pin).catch(() => {});
    setHasPin(true);
  }, []);

  const checkPin = useCallback(
    async (pin: string) =>
      (await secureStorage.get(PIN_KEY).catch(() => null)) === pin,
    [],
  );

  const completeOnboarding = useCallback(
    () =>
      setSession((current) => ({
        ...current,
        isOnboarded: true,
        avatar: current.avatar ?? randomAvatar(),
      })),
    [],
  );

  const logInAsDemoUser = useCallback(
    (phone: string) =>
      setSession((current) => ({
        ...current,
        phone,
        firstName: MOCK_USER.firstName,
        lastName: MOCK_USER.lastName,
        kycStatus: "approved",
        isOnboarded: true,
        avatar: current.avatar ?? randomAvatar(),
      })),
    [],
  );

  const setAvatar = useCallback((avatar: AvatarImage) => {
    setSession((current) => {
      if (
        current.avatar?.kind === "photo" &&
        !(avatar.kind === "photo" && avatar.uri === current.avatar.uri)
      ) {
        deleteAvatarPhoto(current.avatar.uri);
      }
      return { ...current, avatar };
    });
  }, []);

  const resetDemo = useCallback(async () => {
    await Promise.all([
      AsyncStorage.removeItem(STORAGE_KEY),
      secureStorage.remove(PIN_KEY),
    ]).catch(() => {});
    setHasPin(false);
    setSession((current) => {
      if (current.avatar?.kind === "photo")
        deleteAvatarPhoto(current.avatar.uri);
      return EMPTY_SESSION;
    });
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
      setAvatar,
    }),
    [
      session,
      isReady,
      hasPin,
      updateSession,
      savePin,
      checkPin,
      completeOnboarding,
      logInAsDemoUser,
      resetDemo,
      setAvatar,
    ],
  );

  return (
    <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
  );
}

export function useSession() {
  const session = useContext(SessionContext);
  if (!session)
    throw new Error("useSession must be used inside SessionProvider");
  return session;
}
