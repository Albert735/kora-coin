import { useEffect } from "react";
import { View, type StyleProp, type TextStyle } from "react-native";
import {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";

import { cn } from "@/utils/cn";

import { AppText } from "../ui/AppText";
import { Animated } from "./interop";

type AppTextProps = React.ComponentProps<typeof AppText>;

type RevealTextProps = Omit<AppTextProps, "children"> & {
  children: string;
  /** Letters for one short word ("Markets"), words for a sentence. Default: picks for you. */
  by?: "letter" | "word";
  delay?: number;
  /** Time between each piece, in ms. */
  stagger?: number;
  /** Line height of the text in px: the height each piece slides up from. */
  lineHeight: number;
  className?: string;
  style?: StyleProp<TextStyle>;
};

function Piece({
  text,
  delay,
  lineHeight,
  textProps,
}: {
  text: string;
  delay: number;
  lineHeight: number;
  textProps: Omit<AppTextProps, "children">;
}) {
  const reduceMotion = useReducedMotion();
  const progress = useSharedValue(reduceMotion ? 1 : 0);

  useEffect(() => {
    if (reduceMotion) return;
    progress.value = withDelay(
      delay,
      withTiming(1, { duration: 620, easing: Easing.out(Easing.exp) }),
    );
  }, [delay, progress, reduceMotion]);

  const style = useAnimatedStyle(() => ({
    opacity: Math.min(1, progress.value * 1.6),
    transform: [{ translateY: (1 - progress.value) * lineHeight * 0.9 }],
  }));

  // The outer View clips, so each piece slides up from behind an invisible line.
  return (
    <View style={{ overflow: "hidden", height: lineHeight }}>
      <Animated.View style={style}>
        <AppText {...textProps}>{text}</AppText>
      </Animated.View>
    </View>
  );
}

/** Text that slides up into view piece by piece, like a title being unveiled. Plays once. */
export function RevealText({
  children,
  by,
  delay = 0,
  stagger,
  lineHeight,
  className,
  style,
  ...textProps
}: RevealTextProps) {
  const words = children.split(" ");
  const mode =
    by ?? (words.length === 1 && children.length <= 14 ? "letter" : "word");
  const pieces =
    mode === "letter"
      ? [...children]
      : words.map((w, i) => (i < words.length - 1 ? `${w} ` : w));
  const step = stagger ?? (mode === "letter" ? 32 : 60);

  return (
    <View
      accessible
      accessibilityRole="text"
      accessibilityLabel={children}
      className={cn("flex-row flex-wrap", className)}
    >
      {pieces.map((piece, i) => (
        <Piece
          key={`${i}-${piece}`}
          text={piece}
          delay={delay + i * step}
          lineHeight={lineHeight}
          textProps={{ ...textProps, style }}
        />
      ))}
    </View>
  );
}
