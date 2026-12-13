import Animated from "react-native-reanimated";

/**
 * Reanimated's Animated.View, shared by the motion components.
 * Rule: never put Tailwind `className` on an Animated.View. On iOS and Android the animated
 * `style` replaces the class styles, so margins and colors silently disappear.
 * Wrap it instead: <View className="mt-3"><Animated.View style={animatedStyle}>…</Animated.View></View>
 */
export { Animated };
