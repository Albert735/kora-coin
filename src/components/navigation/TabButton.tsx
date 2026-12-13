import Ionicons from "@expo/vector-icons/Ionicons";
import { useEffect, useState } from "react";
import { Pressable, View } from "react-native";
import Animated, {
  Easing,
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import { useTheme } from "@/theme";

import { haptic } from "../motion/haptics";
import { AppText } from "../ui/AppText";
import type { IconName } from "../ui/IconButton";

/**
 * The pill change uses a timed ease, not a spring: the old pill shrinks exactly as fast as
 * the new one grows, so the bar never overflows halfway through a switch.
 */
const SWITCH = { duration: 340, easing: Easing.bezier(0.22, 1, 0.36, 1) };
/** Little bounce when a tab is pressed. */
const PRESS_SPRING = { damping: 16, stiffness: 300, mass: 0.6 };
const LABEL_GAP = 8;
const PILL_PADDING = 16;
const LABEL_STYLE = { fontSize: 16, lineHeight: 22 };

/** Parses "#RRGGBB" or "rgba(r, g, b, a)". */
function toRgba(color: string): [number, number, number, number] {
  if (color.startsWith("#")) {
    const n = Number.parseInt(color.slice(1, 7), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 1];
  }
  const [r = 0, g = 0, b = 0, a = 1] = (color.match(/[\d.]+/g) ?? []).map(Number);
  return [r, g, b, a];
}

/** A see-through colour laid over a solid one, as one solid colour, so animating to it doesn't flash. */
function flatten(over: string, under: string, alpha?: number) {
  const [r1, g1, b1, a1] = toRgba(over);
  const [r2, g2, b2] = toRgba(under);
  const a = alpha ?? a1;
  const mix = (x: number, y: number) => Math.round(x * a + y * (1 - a));
  return `rgb(${mix(r1, r2)}, ${mix(g1, g2)}, ${mix(b1, b2)})`;
}

type TabButtonProps = {
  label: string;
  icon: IconName;
  isActive: boolean;
  /** Circle size when inactive, and the pill's height. */
  size: number;
  onPress: () => void;
};

/**
 * One tab in the floating bar. Becoming active, the circle stretches into a pill, the wash and
 * outline fade to orange, the icon slides left and turns orange, and the label fades in.
 * The tab being left runs the same steps backwards at the same time, so the pill seems to travel.
 */
export function TabButton({ label, icon, isActive, size, onPress }: TabButtonProps) {
  const { colors } = useTheme();
  const reduceMotion = useReducedMotion();
  const [labelWidth, setLabelWidth] = useState(0);
  const progress = useSharedValue(isActive ? 1 : 0);
  const press = useSharedValue(1);
  const iconSize = Math.round(size * 0.44);

  useEffect(() => {
    progress.value = reduceMotion ? (isActive ? 1 : 0) : withTiming(isActive ? 1 : 0, SWITCH);
  }, [isActive, progress, reduceMotion]);

  const activeWidth = PILL_PADDING * 2 + iconSize + LABEL_GAP + labelWidth;
  // Solid versions of the colours, worked out against the bar's card colour.
  const idleFill = colors.circle;
  const activeFill = flatten(colors["signal-soft"], colors.card);
  const idleBorder = flatten(colors.border, colors.card);
  const activeBorder = flatten(colors.signal, colors.card, 0.6);

  const pillStyle = useAnimatedStyle(() => ({
    width: labelWidth ? interpolate(progress.value, [0, 1], [size, activeWidth]) : size,
    backgroundColor: interpolateColor(progress.value, [0, 1], [idleFill, activeFill]),
    borderColor: interpolateColor(progress.value, [0, 1], [idleBorder, activeBorder]),
    transform: [{ scale: press.value }],
  }));

  // Icon slides from the centre of the circle to the left of the pill.
  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: interpolate(progress.value, [0, 1], [(size - 2 - iconSize) / 2, PILL_PADDING - 1]) }],
  }));
  const activeIconStyle = useAnimatedStyle(() => ({ opacity: progress.value }));

  const labelStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0.45, 1], [0, 1], "clamp"),
    transform: [{ translateX: interpolate(progress.value, [0, 1], [-8, 0]) }],
  }));

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: isActive }}
      onPressIn={() => {
        if (!reduceMotion) press.value = withTiming(0.92, { duration: 90 });
      }}
      onPressOut={() => {
        if (!reduceMotion) press.value = withSpring(1, PRESS_SPRING);
      }}
      onPress={() => {
        if (!isActive) haptic.tap();
        onPress();
      }}
    >
      <Animated.View style={[{ height: size, borderRadius: size / 2, borderWidth: 1, overflow: "hidden" }, pillStyle]}>
        <Animated.View style={[{ position: "absolute", top: (size - 2 - iconSize) / 2, left: 0 }, iconStyle]}>
          {/* Grey and orange icons stacked; the orange one fades in, so the colour change is smooth. */}
          <Ionicons name={icon} size={iconSize} color={colors["text-secondary"]} />
          <Animated.View style={[{ position: "absolute", top: 0, left: 0 }, activeIconStyle]}>
            <Ionicons name={icon} size={iconSize} color={colors.accent} />
          </Animated.View>
        </Animated.View>
        <Animated.View
          style={[
            {
              position: "absolute",
              left: PILL_PADDING - 1 + iconSize + LABEL_GAP,
              top: 0,
              bottom: 0,
              justifyContent: "center",
            },
            labelStyle,
          ]}
        >
          <AppText weight="medium" numberOfLines={1} style={LABEL_STYLE}>
            {label}
          </AppText>
        </Animated.View>
      </Animated.View>

      {/* Invisible copy of the label, measured once so the pill knows how wide to grow. */}
      <View pointerEvents="none" style={{ position: "absolute", opacity: 0, left: -9999 }}>
        <AppText weight="medium" style={LABEL_STYLE} onLayout={(e) => setLabelWidth(Math.ceil(e.nativeEvent.layout.width))}>
          {label}
        </AppText>
      </View>
    </Pressable>
  );
}
