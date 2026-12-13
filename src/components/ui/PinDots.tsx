import { useEffect } from "react";
import { View } from "react-native";
import { useAnimatedStyle, useReducedMotion, useSharedValue, withSequence, withSpring, withTiming } from "react-native-reanimated";

import { cn } from "@/utils/cn";

import { Animated } from "../motion/interop";
import { Shake } from "../motion/Shake";

type PinDotsProps = {
  /** How many digits have been typed. */
  filled: number;
  length?: number;
  hasError?: boolean;
  className?: string;
};

/** One dot. Bounces when it fills. */
function Dot({ isFilled, hasError }: { isFilled: boolean; hasError?: boolean }) {
  const reduceMotion = useReducedMotion();
  const scale = useSharedValue(1);

  useEffect(() => {
    if (!isFilled || reduceMotion) return;
    scale.value = withSequence(withTiming(1.4, { duration: 90 }), withSpring(1, { damping: 9, stiffness: 260 }));
  }, [isFilled, reduceMotion, scale]);

  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <Animated.View style={style}>
      <View
        className={cn(
          "h-4 w-4 rounded-full border",
          hasError ? "border-error bg-error" : isFilled ? "border-signal bg-signal" : "border-border-strong bg-transparent",
        )}
      />
    </Animated.View>
  );
}

/** Row of dots for PIN entry: filled dots turn orange and bounce; on error they turn red and the row shakes. */
export function PinDots({ filled, length = 4, hasError, className }: PinDotsProps) {
  return (
    <Shake trigger={hasError}>
      <View className={cn("flex-row justify-center gap-5", className)} accessibilityLabel={`${filled} of ${length} digits entered`}>
        {Array.from({ length }, (_, i) => (
          <Dot key={i} isFilled={i < filled} hasError={hasError} />
        ))}
      </View>
    </Shake>
  );
}
