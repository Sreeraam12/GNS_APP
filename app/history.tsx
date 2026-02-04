import { View, Text, TouchableOpacity, StatusBar, Image, ScrollView, Modal } from "react-native";
import { useEffect, useState } from "react";
import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";
import axios from "axios";
import {
  HomeIcon,
  BookmarkIcon,
  ClockIcon,
  MagnifyingGlassIcon,
  UserIcon,
} from "react-native-heroicons/solid";

export default function History() {
  const [historyData, setHistoryData] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      const storedUsername = await SecureStore.getItemAsync("user_email");

      try {
        const res = await axios.post("https://backend-gns-cycle-portal.onrender.com/user/history", {
          email: storedUsername,
        });

        const convertedData = res.data.history.map(item => ({
          ...item,
          journeyBookedTime: convertToIST(item.journeyBookedTime),
          createdTime: convertToIST(item.createdTime),
        }));

        setHistoryData(convertedData);
      } catch (err) {
        console.error("Failed to fetch history", err.message);
      }
    };

    fetchHistory();
  }, []);


  const openDetails = (ticket) => {
    setSelectedTicket(ticket);
    setModalVisible(true);
  };
  const convertToIST = (utcDate) => {
    const istDate = new Date(utcDate);
    return istDate.toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short',
    });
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
      <View className="flex-1 px-5">
        <Text className="text-primaryGreen text-2xl font-bold text-center mt-6">Booking History</Text>

        {/* Scrollable History List */}
        <ScrollView className="mt-4">
          {historyData.length === 0 ? (
            <Text className="text-white mt-5 text-center">No booking history found.</Text>
          ) : (
            historyData.map((item, index) => (
              <View key={index} className="bg-gray-800 w-full p-4 rounded-xl mb-4">
                <Text className="text-white text-lg font-bold">📍 {item.des}</Text>
                <Text className="text-secondary-lightGray mt-1">
                  📅 {item.journeyBookedTime}
                </Text>
                <Text className="text-white mt-1">🛣️ From: {item.arr}</Text>
                <Text className={`mt-2 font-bold ${item.status === "booked" ? "text-yellow-400" : "text-green-500"}`}>
                  Status: {item.status}
                </Text>
                <TouchableOpacity
                  className="bg-primaryGreen w-full p-3 rounded-lg items-center mt-3"
                  onPress={() => openDetails(item)}
                >
                  <Text className="text-white font-bold">🔍 View Details</Text>
                </TouchableOpacity>
              </View>
            ))
          )}
        </ScrollView>
      </View>

      {/* Modal for Ticket Details */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View className="flex-1 justify-center items-center bg-black bg-opacity-60 px-5">
          <View className="bg-white p-5 rounded-xl w-full">
            <Text className="text-xl font-bold text-primaryGreen mb-3">Ticket Details</Text>
            {selectedTicket && (
              <>
                <Text>🚲 Ticket ID: {selectedTicket._id}</Text>
                <Text>📍 From: {selectedTicket.arr}</Text>
                <Text>🏁 To: {selectedTicket.des}</Text>
                <Text>🕒 Booked On: {selectedTicket.createdTime}</Text>
                <Text>🚀 Journey Time: {selectedTicket.journeyBookedTime}</Text>
                <Text>Status: {selectedTicket.status}</Text>
              </>
            )}
            <TouchableOpacity
              className="bg-primaryGreen p-3 rounded-lg items-center mt-4"
              onPress={() => setModalVisible(false)}
            >
              <Text className="text-white font-bold">Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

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
          <ClockIcon size={28} color="#00C853" />
          <Text className="text-white mt-1">History</Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex-1 items-center" onPress={() => router.push("/search")}>
          <MagnifyingGlassIcon size={28} color="white" />
          <Text className="text-gray-400 mt-1">Search</Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex-1 items-center" onPress={() => router.push("/profile")}>
          <UserIcon size={28} color="white" />
          <Text className="text-gray-400 mt-1">Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
