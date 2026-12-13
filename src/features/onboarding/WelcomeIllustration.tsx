import { useEffect, useId } from "react";
import { View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import Svg, { Circle, Defs, G, LinearGradient, Path, Pattern, Rect, Stop } from "react-native-svg";

type CardKind = "orange" | "peach" | "graphite";

/** Colours for each card's face, top-left to bottom-right. */
const FACES: Record<CardKind, string[]> = {
  orange: ["#FF8A45", "#FF5102", "#D63C00"],
  peach: ["#FFE6D6", "#FFC4A0", "#FF9E66"],
  graphite: ["#3A3A3F", "#1A1A1D", "#0B0B0C"],
};

/** One card drawn in SVG: gradient face, fine dot texture, a light edge, and (front card) chip + contactless. */
function CardFace({ kind, width, height, withDetails }: { kind: CardKind; width: number; height: number; withDetails?: boolean }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [c1, c2, c3] = FACES[kind];
  const r = height * 0.12;
  const chipW = width * 0.13;
  const chipH = chipW * 0.8;
  const chipX = width * 0.1;
  const chipY = height * 0.3;
  const dotColor = kind === "graphite" ? "#FFFFFF" : "#FFFFFF";
  const dotOpacity = kind === "graphite" ? 0.05 : 0.14;

  return (
    <Svg width={width} height={height}>
      <Defs>
        <LinearGradient id={`face${id}`} x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor={c1} />
          <Stop offset="0.55" stopColor={c2} />
          <Stop offset="1" stopColor={c3} />
        </LinearGradient>
        <LinearGradient id={`edge${id}`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#FFFFFF" stopOpacity={kind === "graphite" ? 0.35 : 0.55} />
          <Stop offset="0.25" stopColor="#FFFFFF" stopOpacity="0" />
        </LinearGradient>
        <LinearGradient id={`chip${id}`} x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#FFF4EC" />
          <Stop offset="1" stopColor="#FFD2B3" />
        </LinearGradient>
        <Pattern id={`dots${id}`} width="5" height="5" patternUnits="userSpaceOnUse">
          <Circle cx="2.5" cy="2.5" r="0.9" fill={dotColor} opacity={dotOpacity} />
        </Pattern>
      </Defs>
      <Rect width={width} height={height} rx={r} fill={`url(#face${id})`} />
      <Rect width={width} height={height} rx={r} fill={`url(#dots${id})`} />
      <Rect x={0.5} y={0.5} width={width - 1} height={height - 1} rx={r} fill="none" stroke={`url(#edge${id})`} strokeWidth={1.5} />
      {withDetails ? (
        <G>
          {/* Chip */}
          <Rect x={chipX} y={chipY} width={chipW} height={chipH} rx={chipH * 0.22} fill={`url(#chip${id})`} />
          <Path
            d={`M${chipX + chipW * 0.34} ${chipY} V${chipY + chipH} M${chipX + chipW * 0.66} ${chipY} V${chipY + chipH}
                M${chipX} ${chipY + chipH * 0.5} H${chipX + chipW * 0.34} M${chipX + chipW * 0.66} ${chipY + chipH * 0.5} H${chipX + chipW}
                M${chipX + chipW * 0.34} ${chipY + chipH * 0.3} H${chipX + chipW * 0.66} M${chipX + chipW * 0.34} ${chipY + chipH * 0.7} H${chipX + chipW * 0.66}`}
            stroke="#E8A27A"
            strokeWidth={1.2}
            fill="none"
          />
          {/* Contactless waves */}
          {[0, 1, 2].map((i) => {
            const cx = width * 0.84;
            const cy = height * 0.24;
            const rr = height * (0.05 + i * 0.045);
            return (
              <Path
                key={i}
                d={`M${cx + rr * 0.5} ${cy - rr * 0.87} A${rr} ${rr} 0 0 1 ${cx + rr * 0.5} ${cy + rr * 0.87}`}
                stroke="#FFFFFF"
                strokeOpacity={0.85}
                strokeWidth={2}
                strokeLinecap="round"
                fill="none"
              />
            );
          })}
          {/* Number dots and a short line, like a card's printing */}
          {[0, 1, 2, 3].map((g) => (
            <G key={g}>
              {[0, 1, 2, 3].map((d) => (
                <Circle
                  key={d}
                  cx={width * 0.1 + g * width * 0.17 + d * width * 0.03}
                  cy={height * 0.72}
                  r={2}
                  fill="#FFFFFF"
                  opacity={g === 3 ? 0.95 : 0.6}
                />
              ))}
            </G>
          ))}
          <Rect x={width * 0.1} y={height * 0.83} width={width * 0.26} height={4} rx={2} fill="#FFFFFF" opacity={0.55} />
        </G>
      ) : null}
    </Svg>
  );
}

type FloatingCardProps = {
  kind: CardKind;
  width: number;
  height: number;
  /** Where the card ends up, relative to the centre. */
  x: number;
  y: number;
  rotate: number;
  /** Order in the fan-out (0 = first). */
  order: number;
  /** Float timing, so the cards drift out of step. */
  floatMs: number;
  withDetails?: boolean;
};

/** A card that fans out of the stack on arrival, then gently floats and tilts on a loop. */
function FloatingCard({ kind, width, height, x, y, rotate, order, floatMs, withDetails }: FloatingCardProps) {
  const reduceMotion = useReducedMotion();
  const spread = useSharedValue(reduceMotion ? 1 : 0);
  const float = useSharedValue(0);

  useEffect(() => {
    if (reduceMotion) return;
    spread.value = withDelay(150 + order * 110, withSpring(1, { damping: 14, stiffness: 90, mass: 0.9 }));
    float.value = withDelay(
      900 + order * 180,
      withRepeat(
        withSequence(
          withTiming(1, { duration: floatMs, easing: Easing.inOut(Easing.sin) }),
          withTiming(-1, { duration: floatMs, easing: Easing.inOut(Easing.sin) }),
        ),
        -1,
        true,
      ),
    );
  }, [float, floatMs, order, reduceMotion, spread]);

  const style = useAnimatedStyle(() => ({
    opacity: Math.min(1, spread.value * 1.6),
    transform: [
      { perspective: 900 },
      { translateX: x * spread.value },
      { translateY: y * spread.value + float.value * 7 + (1 - spread.value) * 30 },
      { rotateX: "38deg" },
      { rotateZ: `${rotate * spread.value - 4 * (1 - spread.value) + float.value * 1.6}deg` },
      { scale: 0.86 + 0.14 * spread.value },
    ],
  }));

  return (
    <Animated.View
      style={[
        {
          position: "absolute",
          width,
          height,
          borderRadius: height * 0.12,
          shadowColor: "#000",
          shadowOpacity: 0.35,
          shadowRadius: 18,
          shadowOffset: { width: 0, height: 14 },
          elevation: 10,
        },
        style,
      ]}
    >
      <CardFace kind={kind} width={width} height={height} withDetails={withDetails} />
    </Animated.View>
  );
}

/**
 * The Welcome "object": three payment cards fanned out in perspective, an orange card with a
 * chip in front, a peach one and a graphite one behind. They fan out of a stack when the screen
 * opens, then float gently out of step with each other. Still when Reduce Motion is on.
 */
export function WelcomeIllustration({ size = 320 }: { size?: number }) {
  const width = size * 0.68;
  const height = width / 1.586; // real card proportions

  return (
    <View style={{ width: size, height: size * 0.92 }} className="items-center justify-center self-center">
      {/* Back to front */}
      <FloatingCard kind="graphite" width={width} height={height} x={size * 0.13} y={size * 0.2} rotate={-12} order={0} floatMs={2600} />
      <FloatingCard kind="peach" width={width} height={height} x={size * 0.05} y={size * 0.03} rotate={-12} order={1} floatMs={2900} />
      <FloatingCard
        kind="orange"
        width={width}
        height={height}
        x={-size * 0.05}
        y={-size * 0.16}
        rotate={-12}
        order={2}
        floatMs={3200}
        withDetails
      />
    </View>
  );
}
