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

/** Web: blur bands that get stronger towards the bottom, so the blur has no hard top edge. */
const WEB_BANDS = [
  { top: "0%", intensity: 8 },
  { top: "25%", intensity: 16 },
  { top: "50%", intensity: 28 },
  { top: "72%", intensity: 40 },
] as const;

/**
 * Frosted strip at the bottom of a scroll area: behind the floating tab bar, above a pinned
 * footer button, and at the bottom edge of other screens. Content scrolling down blurs and
 * fades into the background before it's cut off or goes under something.
 * - iOS: real blur, faded in from the top with a gradient mask.
 * - Web: stacked blur bands.
 * - Android: a background fade only (real blur is slow on low-end Android phones).
 */
export function BottomBlur({ height }: { height: number }) {
  const { colors, scheme } = useTheme();
  const tint = scheme === "dark" ? "dark" : "light";
  const bg = colors.background;

  return (
    <View pointerEvents="none" style={[styles.zone, { height }]}>
      {Platform.OS === "ios" ? (
        <MaskedView
          style={StyleSheet.absoluteFill}
          maskElement={
            <LinearGradient
              colors={["transparent", "black", "black"]}
              locations={[0, 0.45, 1]}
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
            key={band.top}
            intensity={band.intensity}
            tint={tint}
            style={[
              StyleSheet.absoluteFill,
              { top: band.top, backgroundColor: "transparent" },
            ]}
          />
        ))
      ) : null}

      {/* Colour fade on top: content dims into the background as it goes under the bar. */}
      <LinearGradient
        colors={[
          withAlpha(bg, 0),
          withAlpha(bg, Platform.OS === "android" ? 0.75 : 0.45),
          withAlpha(bg, Platform.OS === "android" ? 0.96 : 0.8),
        ]}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  zone: { position: "absolute", left: 0, right: 0, bottom: 0 },
});
