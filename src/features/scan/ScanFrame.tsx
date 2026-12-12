import { View } from "react-native";

/** Four orange corner marks over the camera, showing where to hold the code. */
export function ScanFrame({ size }: { size: number }) {
  const corner = "absolute h-10 w-10 border-signal";
  return (
    <View pointerEvents="none" style={{ width: size, height: size }} className="absolute self-center">
      <View className={`${corner} left-0 top-0 rounded-tl-2xl border-l-4 border-t-4`} />
      <View className={`${corner} right-0 top-0 rounded-tr-2xl border-r-4 border-t-4`} />
      <View className={`${corner} bottom-0 left-0 rounded-bl-2xl border-b-4 border-l-4`} />
      <View className={`${corner} bottom-0 right-0 rounded-br-2xl border-b-4 border-r-4`} />
    </View>
  );
}
