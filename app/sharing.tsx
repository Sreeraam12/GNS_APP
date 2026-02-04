// sharing.tsx
import * as SecureStore from "expo-secure-store";
import { router } from "expo-router";

const logout = async () => {
  try {
    await SecureStore.deleteItemAsync("user_token");
    await SecureStore.deleteItemAsync("user_username");
    await SecureStore.deleteItemAsync("user_email");

    console.log("All secure items removed!");
    router.replace("/signin");
  } catch (err) {
    console.error("Error clearing storage:", err);
  }
};
export { logout };
