import { useCallback, useEffect, useState } from "react";

/** Counts down once a second from `seconds` to 0. `restart()` starts again (e.g. "Resend code"). */
export function useCountdown(seconds: number) {
  const [remaining, setRemaining] = useState(seconds);

  useEffect(() => {
    if (remaining <= 0) return;
    const timer = setTimeout(() => setRemaining((r) => r - 1), 1000);
    return () => clearTimeout(timer);
  }, [remaining]);

  const restart = useCallback(() => setRemaining(seconds), [seconds]);

  return { remaining, isDone: remaining <= 0, restart };
}
