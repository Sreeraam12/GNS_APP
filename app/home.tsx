import { View, Text, TouchableOpacity, StatusBar, Image, ScrollView, FlatList, Dimensions } from "react-native";
import { router } from "expo-router";
import { HomeIcon, BookmarkIcon, ClockIcon, MagnifyingGlassIcon, UserIcon } from "react-native-heroicons/solid";
import { useRef, useState, useEffect } from "react";
import * as SecureStore from "expo-secure-store";
import { logout } from "./sharing";

const { width } = Dimensions.get("window"); // Get screen width

export default function Home() {
  const [username, setUsername] = useState("");
 

  useEffect(() => {
    const fetchUsername = async () => {
      const storedUsername = await SecureStore.getItemAsync("user_username");
      if (storedUsername) {
        setUsername(storedUsername);
      }
    };

    fetchUsername();
  }, []);
  const cycleImages = [
    { id: "1", src: require("../assets/images/cycle-1.png") },
    { id: "2", src: require("../assets/images/cycle-2.png") },
    { id: "3", src: require("../assets/images/cycle-3.png") },
  ];

  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % cycleImages.length;
      setCurrentIndex(nextIndex);
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, [currentIndex]);

  return (
    <View className="flex-1 bg-primaryBlack">
      <StatusBar backgroundColor="#00C853" barStyle="light-content" />

      {/* Header */}
      <View className="bg-primaryGreen p-5 flex-row justify-center items-center">
        <Image source={require("../assets/images/logo-white.png")} style={{ width: 48, height: 48, marginRight: 10 }} resizeMode="contain" />
        <Text className="text-white text-2xl font-semibold">GNS - Cycle Portal</Text>
      </View>

      {/* Scrollable Content */}
      <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}>

        {/* Welcome Section */}
        <View className="bg-gray-800 p-6 rounded-xl mt-6 shadow-lg">
          <Text className="text-white text-2xl font-semibold">Hello, {username}</Text>
          <Text className="text-secondary-lightGray text-lg mt-1">
            Welcome to GNS Cycle Portal. How can we assist you today?
          </Text>

          {/* Cycle Image Auto-Slider */}
          <FlatList
            ref={flatListRef}
            data={cycleImages}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Image
                source={item.src}
                style={{
                  width: width * 0.9, // 90% of screen width
                  height: 200,
                  borderRadius: 10,
                  marginTop: 10,
                  marginHorizontal: (width * 0.05) / 2, // Center image
                }}
                resizeMode="cover"
              />
            )}
          />
        </View>

        {/* Quick Actions */}
        <View className="mt-6">
          <Text className="text-primaryGreen text-lg font-semibold mb-2">Quick Actions</Text>

          <TouchableOpacity className="bg-primaryGreen p-5 rounded-xl items-center shadow-lg mb-3" onPress={() => router.push("/book")}>
            <Text className="text-white font-semibold text-lg">Book a Cycle</Text>
          </TouchableOpacity>

          <TouchableOpacity className="bg-gray-800 p-5 rounded-xl items-center shadow-lg mb-3" onPress={() => router.push("/history")}>
            <Text className="text-white font-semibold text-lg">View History</Text>
          </TouchableOpacity>

          <TouchableOpacity className="bg-gray-800 p-5 rounded-xl items-center shadow-lg" onPress={() => router.push("/search")}>
            <Text className="text-white font-semibold text-lg">Search Cycle / Place</Text>
          </TouchableOpacity>
        </View>

        {/* Logout */}
        <TouchableOpacity className="bg-red-600 p-5 rounded-xl items-center mt-6 shadow-lg" onPress={logout}>
          <Text className="text-white font-semibold text-lg">Logout</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Navigation Bar */}
      <View className="bg-gray-900 p-4 flex-row justify-between items-center">
        <TouchableOpacity className="flex-1 items-center" onPress={() => router.push("/home")}>
          <HomeIcon size={28} color="#00C853" />
          <Text className="text-white mt-1 text-sm font-normal">Home</Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex-1 items-center" onPress={() => router.push("/book")}>
          <BookmarkIcon size={28} color="white" />
          <Text className="text-gray-400 mt-1 text-sm font-normal">Book</Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex-1 items-center" onPress={() => router.push("/history")}>
          <ClockIcon size={28} color="white" />
          <Text className="text-gray-400 mt-1 text-sm font-normal">History</Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex-1 items-center" onPress={() => router.push("/search")}>
          <MagnifyingGlassIcon size={28} color="white" />
          <Text className="text-gray-400 mt-1 text-sm font-normal">Search</Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex-1 items-center" onPress={() => router.push("/profile")}>
          <UserIcon size={28} color="white" />
          <Text className="text-gray-400 mt-1 text-sm font-normal">Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
