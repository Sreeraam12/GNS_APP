import { useEffect } from "react";
import { Text, View, ActivityIndicator } from "react-native";
import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";

export default function Index() {
  useEffect(() => {
    const checkAutoLogin = async () => {
      const email = await SecureStore.getItemAsync("user_email");
      const password = await SecureStore.getItemAsync("user_password");

      if (email && password) {
        // ✅ Auto login logic or just redirect to home
        router.replace("/home");
      } else {
        // ❌ No saved login → go to Sign In
        router.replace("/signin");
      }
    };

    checkAutoLogin();
  }, []);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <ActivityIndicator size="large" color="#00C853" />
      <Text style={{ marginTop: 10 }}>Checking credentials...</Text>
    </View>
  );
}
