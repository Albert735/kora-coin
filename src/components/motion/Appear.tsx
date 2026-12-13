import { View } from "react-native";
import { useEffect, type ReactNode } from "react";
import {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";

import { Animated } from "./interop";

type AppearProps = {
  children: ReactNode;
  /** Wait before starting, in ms. Use index × 60 for a staggered list. */
  delay?: number;
  /** How far it rises from, in px. */
  distance?: number;
  className?: string;
};

/** Fades and rises into place once, when first shown. For cards and list rows. */
export function Appear({
  children,
  delay = 0,
  distance = 14,
  className,
}: AppearProps) {
  const reduceMotion = useReducedMotion();
  const progress = useSharedValue(reduceMotion ? 1 : 0);

  useEffect(() => {
    if (reduceMotion) return;
    progress.value = withDelay(
      delay,
      withTiming(1, { duration: 480, easing: Easing.out(Easing.cubic) }),
    );
  }, [delay, progress, reduceMotion]);

  const style = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: (1 - progress.value) * distance }],
  }));
  return (
    <View className={className}>
      <Animated.View style={style}>{children}</Animated.View>
    </View>
  );
}
