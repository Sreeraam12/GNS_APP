import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StatusBar,
  Alert,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import { EyeIcon, EyeSlashIcon } from "react-native-heroicons/solid";
import axios from "axios";
import OTPTextInput from "react-native-otp-textinput"; // ✅ Expo-compatible

export default function SignUp() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email);

  // Step 1: Send OTP to email
  const handleEmailSubmit = async () => {
    if (!isValidEmail(email)) {
      Alert.alert("Invalid Email", "Enter a valid email address!");
      return;
    }

    try {
      const res = await axios.post(
        "https://backend-gns-cycle-portal.onrender.com/user/sendOTP",
        { email }
      );
      Alert.alert("OTP Sent", "Check your email for the OTP.");
      setStep(2);
    } catch (err) {
      console.error(err);
      Alert.alert("Error", err?.response?.data?.message || "Failed to send OTP.");
    }
  };

  // Step 2: Complete signup
  const handleSignUp = async () => {
    if (!username || !password || !confirmPassword || !otp) {
      Alert.alert("Missing Fields", "Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Password Mismatch", "Passwords do not match.");
      return;
    }

    try {
      const res = await axios.post(
        "https://backend-gns-cycle-portal.onrender.com/user/signup",
        {
          email,
          username,
          password,
          confirmPassword,
          otp,
        }
      );
      Alert.alert("Signup Successful", "You can now log in.");
      router.push("/signin");
    } catch (err) {
      console.error(err);
      Alert.alert("Signup Failed", err?.response?.data?.message || "Try again.");
    }
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <View className="flex-1 bg-primaryBlack justify-center items-center p-5">
        <StatusBar backgroundColor="#00C853" barStyle="light-content" />
        <Image
          source={require("../assets/images/logo.png")}
          className="w-32 h-32 mb-6"
        />

        {step === 1 ? (
          // Step 1: Email Input
          <View className="w-full">
            <Text className="text-primaryGreen text-2xl font-bold mb-4 text-center">
              Sign Up
            </Text>

            <TextInput
              className="w-full bg-gray-800 text-secondary-white p-3 rounded-lg mb-4"
              placeholder="Email"
              placeholderTextColor="gray"
              keyboardType="email-address"
              onChangeText={setEmail}
              value={email}
            />

            <TouchableOpacity
              className="bg-primaryGreen w-full p-3 rounded-lg items-center mt-2"
              onPress={handleEmailSubmit}
            >
              <Text className="text-secondary-white font-bold">Send OTP</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.push("/signin")}
              className="mt-4"
            >
              <Text className="text-secondary-lightGray text-center">
                Already have an account?{" "}
                <Text className="text-primaryGreen">Sign In</Text>
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          // Step 2: Complete Sign Up
          <View className="w-full">
            <Text className="text-primaryGreen text-2xl font-bold mb-4 text-center">
              Complete Signup
            </Text>

            {/* Username */}
            <TextInput
              className="w-full bg-gray-800 text-secondary-white p-3 rounded-lg mb-4"
              placeholder="Username"
              placeholderTextColor="gray"
              onChangeText={setUsername}
              value={username}
            />

            {/* Password */}
            <View className="relative mb-4">
              <TextInput
                className="w-full bg-gray-800 text-secondary-white p-3 rounded-lg pr-12"
                placeholder="Password"
                placeholderTextColor="gray"
                secureTextEntry={!showPassword}
                onChangeText={setPassword}
                value={password}
              />
              <TouchableOpacity
                className="absolute right-4 top-3"
                onPress={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeIcon size={24} color="gray" />
                ) : (
                  <EyeSlashIcon size={24} color="gray" />
                )}
              </TouchableOpacity>
            </View>

            {/* Confirm Password */}
            <View className="relative mb-4">
              <TextInput
                className="w-full bg-gray-800 text-secondary-white p-3 rounded-lg pr-12"
                placeholder="Confirm Password"
                placeholderTextColor="gray"
                secureTextEntry={!showConfirmPassword}
                onChangeText={setConfirmPassword}
                value={confirmPassword}
              />
              <TouchableOpacity
                className="absolute right-4 top-3"
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? (
                  <EyeIcon size={24} color="gray" />
                ) : (
                  <EyeSlashIcon size={24} color="gray" />
                )}
              </TouchableOpacity>
            </View>

            {/* OTP Input - Expo friendly */}
            <Text className="text-secondary-white mb-2">Enter OTP</Text>
            <OTPTextInput
              inputCount={6}
              handleTextChange={setOtp}
              tintColor="#00C853"
              offTintColor="#555"
              textInputStyle={{
                backgroundColor: "gray",
                color: "white",
                borderRadius: 5,
              }}
            />

            <TouchableOpacity
              className="bg-primaryGreen w-full p-3 rounded-lg items-center mt-4"
              onPress={handleSignUp}
            >
              <Text className="text-secondary-white font-bold">Verify & Sign Up</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </ScrollView>
  );
}
