import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StatusBar,
  Alert,
} from "react-native";
import { router } from "expo-router";
import axios from "axios";
import * as SecureStore from "expo-secure-store";
import { EyeIcon, EyeSlashIcon } from "react-native-heroicons/solid";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert("Missing Fields", "Please fill in both email and password.");
      return;
    }

    try {
      const res = await axios.post("https://backend-gns-cycle-portal.onrender.com/user/signin", {
        email,
        password,
      });

      const { username,profilePic } = res.data;

      // Store in SecureStore
      await SecureStore.setItemAsync("user_email", email);
      await SecureStore.setItemAsync("user_password", password);
      await SecureStore.setItemAsync("user_username", username);
      await SecureStore.setItemAsync('user_profilePic', JSON.stringify(profilePic));


      Alert.alert("Sign In Successful", `Welcome, ${username}`);
      router.push("/home");
    } catch (err) {
      console.error("SignIn Error:", err?.response?.data || err.message);
      Alert.alert(
        "Sign In Failed",
        err?.response?.data?.message || "Invalid credentials. Try again."
      );
    }
  };

  return (
    <View className="flex-1 bg-primaryBlack justify-center items-center p-5">
      <StatusBar backgroundColor="#00C853" barStyle="light-content" />

      {/* Logo */}
      <Image source={require("../assets/images/logo.png")} className="w-32 h-32 mb-6" />

      <Text className="text-primaryGreen text-2xl font-bold mb-4 text-center">Sign In</Text>

      {/* Email Input */}
      <TextInput
        className="w-full bg-gray-800 text-secondary-white p-3 rounded-lg mb-4"
        placeholder="Email"
        placeholderTextColor="gray"
        keyboardType="email-address"
        autoCapitalize="none"
        onChangeText={setEmail}
      />

      {/* Password Input */}
      <View className="w-full bg-gray-800 rounded-lg flex-row items-center px-3 mb-4">
        <TextInput
          className="flex-1 text-secondary-white p-3"
          placeholder="Password"
          placeholderTextColor="gray"
          secureTextEntry={!showPassword}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          {showPassword ? <EyeIcon size={24} color="gray" /> : <EyeSlashIcon size={24} color="gray" />}
        </TouchableOpacity>
      </View>

      {/* Sign In Button */}
      <TouchableOpacity
        className="bg-primaryGreen w-full p-3 rounded-lg items-center"
        onPress={handleSignIn}
      >
        <Text className="text-secondary-white font-bold">Sign In</Text>
      </TouchableOpacity>

      {/* Navigate to Sign Up */}
      <TouchableOpacity onPress={() => router.push("/signup")} className="mt-4">
        <Text className="text-secondary-lightGray text-center">
          Don't have an account? <Text className="text-primaryGreen">Sign Up</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}
