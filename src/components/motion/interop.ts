import { cssInterop } from "nativewind";
import Animated from "react-native-reanimated";

// Lets Reanimated's Animated.View take Tailwind classes like any other View.
cssInterop(Animated.View, { className: "style" });

export { Animated };
