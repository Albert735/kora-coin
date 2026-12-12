import { Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-bg px-6">
      <Text className="text-4xl font-bold text-white">Kora Coin</Text>
      <Text className="mt-2 text-base text-muted">Expo + NativeWind is working.</Text>
      <View className="mt-8 rounded-2xl bg-accent px-6 py-3">
        <Text className="font-semibold text-white">Ready to build</Text>
      </View>
    </View>
  );
}
