import { View } from "react-native";
import { useCallback, useEffect, useRef, type ReactNode } from "react";
import {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withTiming,
} from "react-native-reanimated";

import { haptic } from "./haptics";
import { Animated } from "./interop";

/** A side-to-side "no" wobble plus an error buzz. */
export function useShake() {
  const x = useSharedValue(0);
  const reduceMotion = useReducedMotion();

  const shake = useCallback(() => {
    haptic.error();
    if (reduceMotion) return;
    const t = (to: number, duration = 55) => withTiming(to, { duration });
    x.value = withSequence(t(-12, 45), t(11), t(-8), t(6), t(-3), t(0, 45));
  }, [reduceMotion, x]);

  const shakeStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }],
  }));
  return { shake, shakeStyle };
}

type ShakeProps = {
  /** Shakes each time this becomes truthy or changes to another truthy value (an error message, a counter…). */
  trigger: unknown;
  children: ReactNode;
  className?: string;
};

/** Wraps something that should wobble on an error: PIN dots, code boxes, an amount. */
export function Shake({ trigger, children, className }: ShakeProps) {
  const { shake, shakeStyle } = useShake();
  const previous = useRef<unknown>(null);

  useEffect(() => {
    if (trigger && trigger !== previous.current) shake();
    previous.current = trigger;
  }, [trigger, shake]);

  return (
    <View className={className}>
      <Animated.View style={shakeStyle}>{children}</Animated.View>
    </View>
  );
}
