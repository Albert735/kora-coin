import { useEffect, useMemo, useState } from "react";

import { useWallet } from "@/hooks/useWallet";
import type { AssetCode } from "@/types/wallet";
import { crossRate } from "@/utils/fees";

/** How long a quoted rate is held before it refreshes, in seconds. */
export const QUOTE_SECONDS = 30;

/**
 * An indicative rate that refreshes every 30 seconds, like a live quote.
 * Demo: each refresh moves it by up to ±0.15% around the mock rate.
 */
export function useLiveRate(from: AssetCode, to: AssetCode, seconds = QUOTE_SECONDS) {
  const { rates } = useWallet();
  const base = useMemo(() => crossRate(from, to, rates), [from, to, rates]);
  const [wobble, setWobble] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(seconds);

  // New pair: start a fresh quote.
  useEffect(() => {
    setWobble(0);
    setSecondsLeft(seconds);
  }, [from, to, seconds]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (secondsLeft <= 1) {
        setWobble((Math.random() - 0.5) * 0.003);
        setSecondsLeft(seconds);
      } else {
        setSecondsLeft((s) => s - 1);
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft, seconds]);

  return { rate: base * (1 + wobble), secondsLeft };
}
