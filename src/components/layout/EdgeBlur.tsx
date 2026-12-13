import RNMaskedView from "@react-native-masked-view/masked-view";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import type { ComponentType, ReactElement, ReactNode } from "react";
import {
  Platform,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { useTheme } from "@/theme";

// The package's class types predate React 19; this is the same component, typed for JSX.
const MaskedView = RNMaskedView as unknown as ComponentType<{
  style?: StyleProp<ViewStyle>;
  maskElement: ReactElement;
  children: ReactNode;
}>;

/** "#000000" + 0.6 → "rgba(0, 0, 0, 0.6)" */
function withAlpha(hex: string, alpha: number) {
  const n = Number.parseInt(hex.replace("#", ""), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

/** Web: blur bands that get stronger towards the screen edge, so the blur has no hard inner edge. */
const WEB_BANDS = [
  { inset: "0%", intensity: 8 },
  { inset: "25%", intensity: 16 },
  { inset: "50%", intensity: 28 },
  { inset: "72%", intensity: 40 },
] as const;

/**
 * Frosted strip at the edge of a scroll area. Bottom: behind the floating tab bar, above a
 * pinned footer button, and at the bottom of other screens. Top: under the status bar.
 * Content scrolling towards the edge blurs and fades into the background instead of being
 * cut off with a hard line.
 * - iOS: real blur, faded in with a gradient mask.
 * - Web: stacked blur bands.
 * - Android: a background fade only (real blur is slow on low-end Android phones).
 */
export function EdgeBlur({
  height,
  edge = "bottom",
}: {
  height: number;
  edge?: "top" | "bottom";
}) {
  // Gradients run from the content (clear) to the screen edge (solid).
  const direction =
    edge === "bottom"
      ? { start: { x: 0, y: 0 }, end: { x: 0, y: 1 } }
      : { start: { x: 0, y: 1 }, end: { x: 0, y: 0 } };
  const { colors, scheme } = useTheme();
  const tint = scheme === "dark" ? "dark" : "light";
  const bg = colors.background;

  return (
    <View
      pointerEvents="none"
      style={[
        styles.zone,
        edge === "bottom" ? { bottom: 0 } : { top: 0 },
        { height },
      ]}
    >
      {Platform.OS === "ios" ? (
        <MaskedView
          style={StyleSheet.absoluteFill}
          maskElement={
            <LinearGradient
              colors={["transparent", "black", "black"]}
              locations={[0, 0.45, 1]}
              {...direction}
              style={StyleSheet.absoluteFill}
            />
          }
        >
          <BlurView
            intensity={36}
            tint={tint}
            style={StyleSheet.absoluteFill}
          />
        </MaskedView>
      ) : Platform.OS === "web" ? (
        WEB_BANDS.map((band) => (
          <BlurView
            key={band.inset}
            intensity={band.intensity}
            tint={tint}
            style={[
              StyleSheet.absoluteFill,
              edge === "bottom" ? { top: band.inset } : { bottom: band.inset },
              { backgroundColor: "transparent" },
            ]}
          />
        ))
      ) : null}

      {/* Colour fade on top: content dims into the background as it reaches the edge. */}
      <LinearGradient
        colors={[
          withAlpha(bg, 0),
          withAlpha(bg, Platform.OS === "android" ? 0.75 : 0.45),
          withAlpha(bg, Platform.OS === "android" ? 0.96 : 0.8),
        ]}
        locations={[0, 0.5, 1]}
        {...direction}
        style={StyleSheet.absoluteFill}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  zone: { position: "absolute", left: 0, right: 0 },
});
