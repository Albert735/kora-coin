import Ionicons from "@expo/vector-icons/Ionicons";
import { useEffect } from "react";
import { View } from "react-native";
import {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

import { Animated, haptic, PopIn } from "@/components/motion";
import { useTheme } from "@/theme";

/** A ring that grows out of the badge and fades, twice. */
function Ripple({ size, delay }: { size: number; delay: number }) {
  const { colors } = useTheme();
  const reduceMotion = useReducedMotion();
  const progress = useSharedValue(0);

  useEffect(() => {
    if (reduceMotion) return;
    progress.value = withDelay(
      delay,
      withRepeat(
        withTiming(1, { duration: 1400, easing: Easing.out(Easing.quad) }),
        2,
        false,
      ),
    );
  }, [delay, progress, reduceMotion]);

  const style = useAnimatedStyle(() => ({
    opacity: progress.value === 0 ? 0 : 0.5 * (1 - progress.value),
    transform: [{ scale: 1 + progress.value * 0.7 }],
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: "absolute",
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: 1,
          borderColor: colors.signal,
        },
        style,
      ]}
    />
  );
}

/** Check mark in a thin orange ring that pops in, with ripples and a success buzz. For "done" screens. */
export function SuccessBadge({ size = 104 }: { size?: number }) {
  const { colors } = useTheme();

  useEffect(() => {
    haptic.success();
  }, []);

  return (
    <View
      style={{ width: size, height: size }}
      className="items-center justify-center self-center"
    >
      <Ripple size={size} delay={300} />
      <PopIn from={0.2}>
        <View
          style={{ width: size, height: size, borderRadius: size / 2 }}
          className="items-center justify-center border border-signal bg-signal-soft"
        >
          <PopIn delay={180} from={0}>
            <Ionicons
              name="checkmark"
              size={size * 0.42}
              color={colors.accent}
            />
          </PopIn>
        </View>
      </PopIn>
    </View>
  );
}
