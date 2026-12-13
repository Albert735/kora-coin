import { useNetInfo } from "@react-native-community/netinfo";
import { useEffect, useState } from "react";
import { Platform } from "react-native";

/** Browsers: follow the window's online/offline events (NetInfo can miss them in Chrome). */
function useBrowserOnline() {
  const [isOnline, setIsOnline] = useState(typeof navigator === "undefined" ? true : navigator.onLine);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const update = () => setIsOnline(navigator.onLine);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);
  return isOnline;
}

/** Phones: NetInfo. Unknown (still checking) counts as online. */
function useNativeOnline() {
  const { isConnected, isInternetReachable } = useNetInfo();
  return isConnected !== false && isInternetReachable !== false;
}

/** False when the phone has no connection. */
export const useIsOnline = Platform.OS === "web" ? useBrowserOnline : useNativeOnline;
