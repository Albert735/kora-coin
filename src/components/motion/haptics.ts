import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

/** Small buzzes that go with animations. Do nothing on the web. */
export const haptic = {
  tap: () => Platform.OS !== "web" && Haptics.selectionAsync().catch(() => {}),
  error: () => Platform.OS !== "web" && Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {}),
  success: () => Platform.OS !== "web" && Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {}),
};
