import { View } from "react-native";

import { useTheme } from "@/theme";

/**
 * The Welcome "object": two separated rounded plates floating on the dark stage,
 * tilted in opposite directions with a faint light catching their top edges.
 * A small orange mark sits on the front plate. Plain views, light on low-end phones.
 */
export function WelcomeIllustration({ size = 300 }: { size?: number }) {
  const { scheme } = useTheme();
  const isDark = scheme === "dark";
  const plateW = size * 0.66;
  const plateH = size * 0.42;

  const plate = (rotate: string, offsetY: number, face: string, side: string, highlight: string, z: number) => (
    <View
      style={{
        position: "absolute",
        width: plateW,
        height: plateH,
        borderRadius: plateH * 0.22,
        backgroundColor: face,
        borderTopWidth: 1,
        borderLeftWidth: 0.5,
        borderRightWidth: 0.5,
        borderBottomWidth: 6,
        borderTopColor: highlight,
        borderLeftColor: highlight,
        borderRightColor: highlight,
        borderBottomColor: side,
        transform: [{ translateY: offsetY }, { rotate }],
        zIndex: z,
      }}
    />
  );

  return (
    <View style={{ width: size, height: size * 0.8 }} className="items-center justify-center self-center">
      {plate(
        "10deg",
        size * 0.13,
        isDark ? "#141416" : "#E4E4E8",
        isDark ? "#050506" : "#CFCFD4",
        isDark ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.9)",
        1,
      )}
      {plate(
        "-8deg",
        -size * 0.08,
        isDark ? "#1E1E21" : "#FFFFFF",
        isDark ? "#0A0A0B" : "#D9D9DE",
        isDark ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,1)",
        2,
      )}
      {/* Orange mark on the front plate */}
      <View
        style={{
          position: "absolute",
          zIndex: 3,
          width: size * 0.07,
          height: size * 0.07,
          borderRadius: size * 0.018,
          transform: [{ translateY: -size * 0.08 }, { rotate: "-8deg" }],
        }}
        className="bg-signal"
      />
    </View>
  );
}
