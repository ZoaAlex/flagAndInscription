import { router } from "expo-router";
import { Button, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Home Screen</Text>
      <Button title="Découvrer notre appli" onPress={() => router.navigate("/(tabs)/countrieFlag") } />
    </View>
  );
}


