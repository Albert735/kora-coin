import { Pressable, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  withTiming,
  Easing,
} from "react-native-reanimated";

import { AppText } from "@/components/ui";
import { balanceGradient as g } from "@/theme";

type Currency = "USDT" | "GHS";

const OPTIONS: { value: Currency; label: string }[] = [
  { value: "USDT", label: "USDT" },
  { value: "GHS", label: "GH₵" },
];
const ITEM_WIDTH = 50;

/** Small two-way switch on the balance card: total in USDT or in cedis. A light knob slides between them. */
export function CurrencySwitch({
  value,
  onChange,
}: {
  value: Currency;
  onChange: (value: Currency) => void;
}) {
  const reduceMotion = useReducedMotion();
  const index = OPTIONS.findIndex((o) => o.value === value);

  const knobStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: reduceMotion
          ? index * ITEM_WIDTH
          : withTiming(index * ITEM_WIDTH, {
              duration: 260,
              easing: Easing.bezier(0.22, 1, 0.36, 1),
            }),
      },
    ],
  }));

  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel="Show total in"
      className="flex-row rounded-full p-[3px]"
      style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
    >
      <Animated.View
        pointerEvents="none"
        style={[
          {
            position: "absolute",
            top: 3,
            left: 3,
            width: ITEM_WIDTH,
            bottom: 3,
            borderRadius: 999,
            backgroundColor: g.text,
          },
          knobStyle,
        ]}
      />
      {OPTIONS.map((option) => {
        const isSelected = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="radio"
            accessibilityLabel={`Total in ${option.label}`}
            accessibilityState={{ selected: isSelected }}
            onPress={() => onChange(option.value)}
            hitSlop={6}
            style={{ width: ITEM_WIDTH }}
            className="h-7 items-center justify-center"
          >
            <AppText
              variant="caption"
              weight="medium"
              style={{ color: isSelected ? "#0F1012" : g.textMuted }}
            >
              {option.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}
