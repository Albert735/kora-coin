import { useEffect } from "react";
import { View, type StyleProp, type TextStyle } from "react-native";
import {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import { AppText } from "../ui/AppText";
import { Animated } from "./interop";

type AppTextProps = React.ComponentProps<typeof AppText>;

function Digit({
  char,
  rise,
  textProps,
}: {
  char: string;
  rise: number;
  textProps: Omit<AppTextProps, "children">;
}) {
  const reduceMotion = useReducedMotion();
  const progress = useSharedValue(reduceMotion ? 1 : 0);

  useEffect(() => {
    if (reduceMotion) return;
    progress.value = withSpring(1, { damping: 12, stiffness: 260, mass: 0.6 });
  }, [progress, reduceMotion]);

  const opacity = useSharedValue(reduceMotion ? 1 : 0);
  useEffect(() => {
    if (!reduceMotion) opacity.value = withTiming(1, { duration: 120 });
  }, [opacity, reduceMotion]);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { translateY: (1 - progress.value) * rise },
      { scale: 0.55 + 0.45 * progress.value },
    ],
  }));

  return (
    <Animated.View style={style}>
      <AppText {...textProps}>{char}</AppText>
    </Animated.View>
  );
}

type PopDigitsProps = Omit<AppTextProps, "children"> & {
  /** The text to show, e.g. "1,250.5". Each character that changes pops in. */
  text: string;
  /** How far a new character rises from, in px. About half the font size works well. */
  rise?: number;
  style?: StyleProp<TextStyle>;
};

/**
 * Number pop-ins: each character is its own piece, keyed by position and value,
 * so typing "5" pops in only the new 5, and a changed digit springs up in place.
 */
export function PopDigits({ text, rise = 18, ...textProps }: PopDigitsProps) {
  return (
    <View
      accessible
      accessibilityRole="text"
      accessibilityLabel={text}
      className="flex-row items-end"
    >
      {[...text].map((char, i) => (
        <Digit
          key={`${i}-${char}`}
          char={char}
          rise={rise}
          textProps={textProps}
        />
      ))}
    </View>
  );
}
