import { View, Text, TouchableOpacity, StatusBar, Image, ScrollView } from "react-native";
import { router } from "expo-router";
import RNPickerSelect from "react-native-picker-select";
import axios from "axios";
import {
  HomeIcon,
  BookmarkIcon,
  ClockIcon,
  MagnifyingGlassIcon,
  UserIcon,
} from "react-native-heroicons/solid";
import { useState } from "react";

export default function Search() {
  const [selectedSearch, setSelectedSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const allowedOptions = [
    { label: "Katpadi (KPD)", value: "KPD" },
    { label: "VIT (Vellore Institute Of Technology)", value: "VIT" },
    { label: "VNB (Vellore New Bus Stand)", value: "VNB" },
    { label: "VOB (Vellore Old Bus Stand)", value: "VOB" },
    { label: "BGM (Bagayam)", value: "BGM" },
    { label: "VGT (Vellore Golden Temple)", value: "VGT" },

    { label: "G001 (Gear Cycle 1)", value: "G001" },
    { label: "G002 (Gear Cycle 2)", value: "G002" },
    { label: "G003 (Gear Cycle 3)", value: "G003" },
    { label: "G004 (Gear Cycle 4)", value: "G004" },
    { label: "G005 (Gear Cycle 5)", value: "G005" },
    { label: "G006 (Gear Cycle 6)", value: "G006" },

    { label: "NG01 (Non-Gear Cycle 1)", value: "NG01" },
    { label: "NG02 (Non-Gear Cycle 2)", value: "NG02" },
    { label: "NG03 (Non-Gear Cycle 3)", value: "NG03" },
    { label: "NG04 (Non-Gear Cycle 4)", value: "NG04" },
    { label: "NG05 (Non-Gear Cycle 5)", value: "NG05" },
    { label: "NG06 (Non-Gear Cycle 6)", value: "NG06" },

    { label: "O001 (Other Cycle 1)", value: "O001" },
    { label: "O002 (Other Cycle 2)", value: "O002" },
    { label: "O003 (Other Cycle 3)", value: "O003" },
    { label: "O004 (Other Cycle 4)", value: "O004" },
    { label: "O005 (Other Cycle 5)", value: "O005" },
    { label: "O006 (Other Cycle 6)", value: "O006" },
  ];
  const [isSingle, setIsSingle] = useState(false); // true = cycleId, false = loc
  const handleSearch = async (value) => {
    setSelectedSearch(value);
    if (!value) return;

    const url = value.length === 4
      ? `https://backend-gns-cycle-portal.onrender.com/cycle/getCycle?cycleId=${value}`
      : `https://backend-gns-cycle-portal.onrender.com/cycle/getCycle?location=${value}`;

    try {
      const res = await axios.get(url);
      if (res.data.cycle) {
        setSearchResults([res.data.cycle]);
        setIsSingle(true);
      } else if (res.data.cycles) {
        const cycles = res.data.cycles.map(c => c.cycle);
        setSearchResults(cycles);
        setIsSingle(false);
      }
    } catch (error) {
      console.error("Search API Error:", error.message);
    }
  };


  return (
    <View className="flex-1 bg-primaryBlack">
      <StatusBar backgroundColor="#00C853" barStyle="light-content" />

      {/* Header */}
      <View className="bg-primaryGreen p-4 flex-row justify-center items-center">
        <Image source={require("../assets/images/logo-white.png")} className="w-10 h-10 mr-5" />
        <Text className="text-white text-xl font-bold">GNS - Cycle Portal</Text>
      </View>

      {/* Main */}
      <View className="flex-1 px-5">
        <Text className="text-primaryGreen text-2xl font-bold text-center mt-6">
          Search Cycles & Locations
        </Text>

        {/* Dropdown Picker */}
        <View className="mt-4">
          <RNPickerSelect
            onValueChange={(value) => handleSearch(value)}
            items={allowedOptions}
            placeholder={{ label: "Select Location or Cycle ID...", value: null }}
            style={{
              inputIOS: {
                padding: 16,
                backgroundColor: "#1c1c1e",
                color: "white",
                borderRadius: 10,
                marginBottom: 10,
              },
              inputAndroid: {
                padding: 16,
                backgroundColor: "#1c1c1e",
                color: "white",
                borderRadius: 10,
                marginBottom: 10,
              },
            }}
          />
        </View>

        {/* Search Results */}
        {/* <ScrollView className="mt-2">
          {searchResults.length > 0 ? (
            searchResults.map((item, index) => (
              <View key={index} className="bg-gray-800 w-full p-4 rounded-xl mb-4">
                <Text className="text-white text-lg font-bold">{item.name}</Text>
                <Text className="text-secondary-lightGray mt-1">📍 {item.loc}</Text>
                <Text className="text-primaryGreen mt-1 font-bold">🚲 Available</Text>

                <TouchableOpacity
                  className="bg-primaryGreen w-full p-3 rounded-lg items-center mt-3"
                  onPress={() => alert(`Booking at ${item.name}`)}
                >
                  <Text className="text-white font-bold">✅ Book Now</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  className="bg-gray-700 w-full p-3 rounded-lg items-center mt-2"
                  onPress={() => alert(`Viewing details for ${item.name}`)}
                >
                  <Text className="text-white font-bold">🔍 View Details</Text>
                </TouchableOpacity>
              </View>
            ))
          ) : (
            <Text className="text-secondary-lightGray text-center mt-6">
              No cycles available for this selection...
            </Text>
          )}
        </ScrollView> */}
        <ScrollView className="mt-4">
          {searchResults.length > 0 ? (
            searchResults.map((item, index) => (
              <View key={index} className="bg-gray-800 w-full p-4 rounded-xl mb-4">
                <Text className="text-white text-lg font-bold">{item.name}</Text>
                <Text className="text-secondary-lightGray mt-1">📍 {item.loc}</Text>
                <Text className="text-primaryGreen mt-1 font-bold">🔢 {item.cycleId}</Text>
                <Text className="text-yellow-500 mt-1">Status: {item.currentStatus}</Text>

                {/* <TouchableOpacity
                  className="bg-primaryGreen w-full p-3 rounded-lg items-center mt-3"
                  onPress={() => alert(`Booking ${item.name}`)}
                >
                  <Text className="text-white font-bold">✅ Book Now</Text>
                </TouchableOpacity> */}
              </View>
            ))
          ) : (
            <Text className="text-secondary-lightGray text-center mt-6">No results found...</Text>
          )}
        </ScrollView>

      </View>

      {/* Bottom Nav */}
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
          <MagnifyingGlassIcon size={28} color="#00C853" />
          <Text className="text-white mt-1">Search</Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex-1 items-center" onPress={() => router.push("/profile")}>
          <UserIcon size={28} color="white" />
          <Text className="text-gray-400 mt-1">Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
