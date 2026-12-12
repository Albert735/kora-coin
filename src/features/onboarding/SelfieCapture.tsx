import Ionicons from "@expo/vector-icons/Ionicons";
import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, View } from "react-native";

import { AppText } from "@/components/ui";
import { useTheme } from "@/theme";
import { cn } from "@/utils/cn";

type SelfieState = "idle" | "capturing" | "done";

type SelfieCaptureProps = {
  isDone: boolean;
  onCaptured: () => void;
};

/** Round selfie frame. Tap to "take" the selfie (simulated: no camera is used in the demo). */
export function SelfieCapture({ isDone, onCaptured }: SelfieCaptureProps) {
  const { colors } = useTheme();
  const [state, setState] = useState<SelfieState>(isDone ? "done" : "idle");

  useEffect(() => {
    if (state !== "capturing") return;
    const timer = setTimeout(() => {
      setState("done");
      onCaptured();
    }, 1600);
    return () => clearTimeout(timer);
  }, [state, onCaptured]);

  return (
    <View className="items-center">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={state === "done" ? "Selfie taken. Tap to retake" : "Take a selfie"}
        onPress={() => setState("capturing")}
        disabled={state === "capturing"}
        className={cn(
          "h-60 w-60 items-center justify-center rounded-full border-2 bg-card",
          state === "done" ? "border-signal" : "border-dashed border-border-strong",
        )}
      >
        {state === "idle" ? (
          <>
            <Ionicons name="camera-outline" size={40} color={colors.accent} />
            <AppText weight="medium" className="mt-3">
              Tap to open camera
            </AppText>
          </>
        ) : state === "capturing" ? (
          <>
            <ActivityIndicator color={colors.accent} />
            <AppText tone="secondary" className="mt-3">
              Hold still…
            </AppText>
          </>
        ) : (
          <>
            <View className="h-16 w-16 items-center justify-center rounded-full bg-signal">
              <Ionicons name="checkmark" size={34} color={colors["on-signal"]} />
            </View>
            <AppText weight="medium" className="mt-3">
              Selfie captured
            </AppText>
            <AppText variant="small" tone="secondary">
              Tap to retake
            </AppText>
          </>
        )}
      </Pressable>

      <View className="mt-6 flex-row flex-wrap justify-center gap-2">
        {["Face the light", "Remove glasses", "Keep a neutral face"].map((tip) => (
          <View key={tip} className="rounded-full border border-border bg-card px-3 py-1.5">
            <AppText variant="caption" tone="secondary">
              {tip}
            </AppText>
          </View>
        ))}
      </View>
    </View>
  );
}
