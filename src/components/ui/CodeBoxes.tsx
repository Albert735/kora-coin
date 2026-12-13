import { View } from "react-native";

import { cn } from "@/utils/cn";

import { PopIn } from "../motion/PopIn";
import { Shake } from "../motion/Shake";
import { AppText } from "./AppText";

type CodeBoxesProps = {
  value: string;
  length?: number;
  /** Turns the boxes red and shakes them, e.g. after a wrong code. */
  hasError?: boolean;
  className?: string;
};

/** One box per digit of a verification code. The next empty box gets the orange outline; digits pop in. */
export function CodeBoxes({ value, length = 6, hasError, className }: CodeBoxesProps) {
  return (
    <Shake trigger={hasError}>
      <View className={cn("flex-row justify-between gap-2", className)}>
        {Array.from({ length }, (_, i) => {
          const digit = value[i];
          const isNext = i === value.length;
          return (
            <View
              key={i}
              className={cn(
                "h-16 flex-1 items-center justify-center rounded-2xl border bg-card",
                hasError ? "border-error" : isNext ? "border-accent" : digit ? "border-border-strong" : "border-border",
              )}
            >
              {digit ? (
                <PopIn key={`${i}-${digit}`} from={0.3}>
                  <AppText variant="amount-sm" style={{ fontSize: 30, lineHeight: 36 }}>
                    {digit}
                  </AppText>
                </PopIn>
              ) : null}
            </View>
          );
        })}
      </View>
    </Shake>
  );
}
