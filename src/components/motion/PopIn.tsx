import { View } from "react-native";
import { useEffect, type ReactNode } from "react";
import {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import { Animated } from "./interop";

type PopInProps = {
  children: ReactNode;
  delay?: number;
  /** Starting size, 0–1. */
  from?: number;
  className?: string;
};

/** Grows in with a springy overshoot: success badges, new digits, filled PIN dots. */
export function PopIn({
  children,
  delay = 0,
  from = 0.5,
  className,
}: PopInProps) {
  const reduceMotion = useReducedMotion();
  const scale = useSharedValue(reduceMotion ? 1 : from);
  const opacity = useSharedValue(reduceMotion ? 1 : 0);

  useEffect(() => {
    if (reduceMotion) return;
    scale.value = withDelay(
      delay,
      withSpring(1, { damping: 11, stiffness: 220, mass: 0.7 }),
    );
    opacity.value = withDelay(delay, withTiming(1, { duration: 140 }));
  }, [delay, opacity, reduceMotion, scale]);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));
  return (
    <View className={className}>
      <Animated.View style={style}>{children}</Animated.View>
    </View>
  );
}
