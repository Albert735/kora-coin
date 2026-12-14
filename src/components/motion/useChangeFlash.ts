import { useEffect, useRef, useState } from "react";

/**
 * "up" or "down" for a moment after a number changes (e.g. a balance after a conversion),
 * so it can briefly turn green or red. Nothing on first show.
 */
export function useChangeFlash(value: number, durationMs = 1600) {
  const previous = useRef(value);
  const [flash, setFlash] = useState<"up" | "down" | null>(null);

  useEffect(() => {
    const before = previous.current;
    previous.current = value;
    if (Math.abs(value - before) < 1e-9) return;
    setFlash(value > before ? "up" : "down");
    const timer = setTimeout(() => setFlash(null), durationMs);
    return () => clearTimeout(timer);
  }, [value, durationMs]);

  return flash;
}
