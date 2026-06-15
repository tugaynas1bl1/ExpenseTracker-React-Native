import "../../global.css";
import { Stack } from "expo-router";
import { View } from "react-native";

export default function RootLayout() {
  return (
    <View style={{ flex: 1, backgroundColor: 'white' }}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" options={{ title: "Onboarding" }}/>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="products" options={{ title: "Products" }} />
      </Stack>
    </View>
  );
}