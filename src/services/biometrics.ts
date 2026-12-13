import * as LocalAuthentication from "expo-local-authentication";
import { Platform } from "react-native";

/** What the phone offers: "Face ID", "Fingerprint", or null when there's nothing set up (or on the web). */
export async function getBiometricLabel(): Promise<string | null> {
  if (Platform.OS === "web") return null;
  try {
    const [hasHardware, isEnrolled] = await Promise.all([
      LocalAuthentication.hasHardwareAsync(),
      LocalAuthentication.isEnrolledAsync(),
    ]);
    if (!hasHardware || !isEnrolled) return null;
    const types = await LocalAuthentication.supportedAuthenticationTypesAsync();
    if (types.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) {
      return Platform.OS === "ios" ? "Face ID" : "Face unlock";
    }
    return Platform.OS === "ios" ? "Touch ID" : "Fingerprint";
  } catch {
    return null;
  }
}

/** Shows the phone's Face ID / fingerprint prompt. True if the person passed. */
export async function askForBiometrics(reason: string): Promise<boolean> {
  if (Platform.OS === "web") return false;
  try {
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: reason,
      cancelLabel: "Use PIN",
      disableDeviceFallback: true,
    });
    return result.success;
  } catch {
    return false;
  }
}
