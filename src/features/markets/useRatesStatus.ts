import { useCallback, useEffect, useState } from "react";

import { useIsOnline } from "@/hooks/useIsOnline";

/** Demo: how long a rates refresh "takes", so the loading state (screen 51) can be seen. */
const FAKE_FETCH_MS = 700;

// Kept for the whole app session, so rates only "load" the first time Markets opens.
let lastUpdated: Date | null = null;

/**
 * Loading and freshness for the Markets tab. Rates are mock data; this only
 * simulates fetching them, and keeps the last time they were "updated" for the offline note.
 */
export function useRatesStatus() {
  const isOnline = useIsOnline();
  const [isLoading, setIsLoading] = useState(lastUpdated === null);
  const [updatedAt, setUpdatedAt] = useState<Date | null>(lastUpdated);

  const refresh = useCallback(() => {
    if (!isOnline) return;
    setIsLoading(true);
    setTimeout(() => {
      lastUpdated = new Date();
      setUpdatedAt(lastUpdated);
      setIsLoading(false);
    }, FAKE_FETCH_MS);
  }, [isOnline]);

  useEffect(() => {
    if (lastUpdated === null && isOnline) refresh();
    if (lastUpdated === null && !isOnline) setIsLoading(false);
  }, [isOnline, refresh]);

  return { isLoading, isOnline, updatedAt, refresh };
}
