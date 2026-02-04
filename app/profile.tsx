import { View, Text, TouchableOpacity, StatusBar, Image, ScrollView } from "react-native";
import { router } from "expo-router";
import { useRef, useState, useEffect } from "react";
import * as SecureStore from "expo-secure-store";
import {
  HomeIcon,
  BookmarkIcon,
  ClockIcon,
  MagnifyingGlassIcon,
  UserIcon,
} from "react-native-heroicons/solid";
import { logout } from "./sharing";

export default function Profile() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");

  const [profileImage, setProfileImage] = useState("");

  useEffect(() => {
    const fetchUserData = async () => {
      const storedUsername = await SecureStore.getItemAsync("user_username");
      const storedUseremail = await SecureStore.getItemAsync("user_email");
      const storedProfilePic = JSON.parse(await SecureStore.getItemAsync('user_profilePic'));


      if (storedUsername) setUsername(storedUsername);
      if (storedUseremail) setEmail(storedUseremail);
      if (storedProfilePic) setProfileImage(storedProfilePic);
    };

    fetchUserData();
  }, []);
  // Sample User Data
  const userData = {
    // name: "John Doe",
    // email: "johndoe@example.com",
    // phone: "+123 456 7890",
    // membership: "Premium Member",
    profilePic: require("../assets/images/logo.png"), // Replace with actual image
  };

  return (
    <View className="flex-1 bg-primaryBlack">
      <StatusBar backgroundColor="#00C853" barStyle="light-content" />

      {/* Green Top Bar */}
      <View className="bg-primaryGreen p-4 flex-row justify-center items-center">
        <Image source={require("../assets/images/logo-white.png")} className="w-10 h-10 mr-5" />
        <Text className="text-white text-xl font-bold">GNS - Cycle Portal</Text>
      </View>

      {/* Main Content */}
      <View className="flex-1 px-5 items-center">
        <Text className="text-primaryGreen text-2xl font-bold text-center mt-6">My Profile</Text>

        {/* Profile Picture */}
        <Image
          source={
            profileImage
              ? { uri: `data:image/jpeg;base64,${profileImage}` }
              : require("../assets/images/logo.png") // fallback if not set
          }
          className="w-24 h-24 rounded-full mt-6"
        />

        {/* User Info */}
        <Text className="text-white text-xl font-bold mt-4">{username}</Text>
        <Text className="text-secondary-lightGray text-lg">{email}</Text>
        {/* <Text className="text-secondary-lightGray text-lg">{userData.phone}</Text>
        <Text className="text-primaryGreen text-lg font-bold mt-2">{userData.membership}</Text> */}

        {/* Buttons */}
        <TouchableOpacity
          className="bg-primaryGreen w-full p-3 rounded-lg items-center mt-6"
          onPress={() => router.push("/editProfile")}
        >
          <Text className="text-white font-bold">✏️ Edit Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="bg-red-600 w-full p-3 rounded-lg items-center mt-4"
          onPress={logout}
        >
          <Text className="text-white font-bold">🚪 Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Navigation Bar */}
      <View className="bg-gray-900 p-4 flex-row justify-between items-center">
        <TouchableOpacity className="flex-1 items-center" onPress={() => router.push("/home")}>
          <HomeIcon size={28} color="white" />
          <Text className="text-gray-400 mt-1">Home</Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex-1 items-center" onPress={() => router.push("/book")}>
          <BookmarkIcon size={28} color="white" />
          <Text className="text-gray-400 mt-1">Book</Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex-1 items-center" onPress={() => router.push("/history")}>
          <ClockIcon size={28} color="white" />
          <Text className="text-gray-400 mt-1">History</Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex-1 items-center" onPress={() => router.push("/search")}>
          <MagnifyingGlassIcon size={28} color="white" />
          <Text className="text-gray-400 mt-1">Search</Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex-1 items-center" onPress={() => router.push("/profile")}>
          <UserIcon size={28} color="#00C853" />
          <Text className="text-white mt-1">Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
