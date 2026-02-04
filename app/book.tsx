import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  Alert,
} from "react-native";
import * as SecureStore from "expo-secure-store";
import { Picker } from "@react-native-picker/picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import { router } from "expo-router";
import {
  HomeIcon,
  BookmarkIcon,
  ClockIcon,
  MagnifyingGlassIcon,
  UserIcon,
} from "react-native-heroicons/solid";

export default function BookCycle() {
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedCycle, setSelectedCycle] = useState("");
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [availableCycles, setAvailableCycles] = useState([]);

  const locations = [
    { name: "Katpadi", code: "KPD" },
    { name: "VIT", code: "VIT" },
    { name: "Vellore New Bus Stand", code: "VNB" },
    { name: "Vellore Old Bus Stand", code: "VOB" },
    { name: "Bagayam", code: "BGM" },
    { name: "Golden Temple", code: "VGT" },
  ];
  const [selectedDestination, setSelectedDestination] = useState("");
   const [email, setEmail] = useState("");
  
    useEffect(() => {
      const fetchUserData = async () => {
        const storedUseremail = await SecureStore.getItemAsync("user_email");
        if (storedUseremail) setEmail(storedUseremail);
      };
  
      fetchUserData();
    }, []);

  const backendUrl = "https://backend-gns-cycle-portal.onrender.com";

  const fetchAvailableCycles = async () => {
    if (!selectedLocation || !date) return;

    const utcTime = date.toISOString();
    console.log("Fetching with:", {
      location: selectedLocation,
      time: utcTime,
    });

    try {
      const res = await fetch(`${backendUrl}/cycle/available-at-time`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          loc: selectedLocation,
          time: utcTime,
        }),
      });

      const data = await res.json();
      // console.log("Available cycles response:", data);

      if (Array.isArray(data.availableCycles)) {
        const ids = data.availableCycles.map((cycle) => cycle.cycleId);
        setAvailableCycles(ids);
        setSelectedCycle(ids[0] || "");
      } else {
        Alert.alert("No Cycles", "No cycles available at the selected time.");
        setAvailableCycles([]);
        setSelectedCycle("");
      }
    } catch (error) {
      console.error("Failed to fetch cycles:", error);
      Alert.alert("Error", "Failed to fetch available cycles.");
    }
  };

  const handleBooking = async () => {
    if (!selectedCycle || !selectedDestination) return;

    try {
      const journeyBookedTime = date.toISOString();
      const res = await fetch(`${backendUrl}/cycle/book`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cycleId: selectedCycle,
          email, // Replace with real user email
          arr: selectedLocation,
          des: selectedDestination,
          journeyBookedTime,
        }),
      });

      if (res.ok) {
        Alert.alert("Success", `Cycle ${selectedCycle} booked to ${selectedDestination}`);
        router.push("/home");
      } else {
        const err = await res.json();
        Alert.alert("Error", err.message || "Booking failed.");
      }
    } catch (error) {
      console.error("Booking error:", error);
      Alert.alert("Error", "Booking request failed.");
    }
  };

  const onDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      const newDate = new Date(date);
      newDate.setFullYear(
        selectedDate.getFullYear(),
        selectedDate.getMonth(),
        selectedDate.getDate()
      );
      setDate(newDate);
    }
  };

  const onTimeChange = (event, selectedTime) => {
    setShowTimePicker(false);
    if (selectedTime) {
      const newDate = new Date(date);
      newDate.setHours(selectedTime.getHours());
      newDate.setMinutes(selectedTime.getMinutes());
      setDate(newDate);
    }
  };

  // 👇 UseEffect to refetch cycles when location/date changes
  useEffect(() => {
    if (selectedLocation && date) {
      fetchAvailableCycles();
    }
  }, [selectedLocation, date]);

  return (
    <View className="flex-1 bg-primaryBlack">
      <StatusBar backgroundColor="#00C853" barStyle="light-content" />
      <View className="bg-primaryGreen p-4 flex-row justify-center items-center">
        <Text className="text-white text-xl font-bold">GNS - Cycle Booking</Text>
      </View>

      <ScrollView className="flex-1 px-5" contentContainerStyle={{ paddingBottom: 20 }}>
        <Text className="text-primaryGreen text-2xl font-bold mt-6">Book Your Cycle</Text>
        <Text className="text-secondary-lightGray text-lg mt-2">
          Select location, date, time, and confirm your ride.
        </Text>

        {/* Location Picker */}
        <Text className="text-white mt-6 text-lg font-bold">Pickup Location:</Text>
        <View className="bg-gray-800 w-full rounded-xl mt-2">
          <Picker
            selectedValue={selectedLocation}
            onValueChange={(value) => setSelectedLocation(value)}
            style={{ color: "white" }}
          >
            <Picker.Item label="Select Location" value="" />
            {locations.map((loc, idx) => (
              <Picker.Item key={idx} label={loc.name} value={loc.code} />
            ))}
          </Picker>
        </View>

        {/* Date Picker */}
        <Text className="text-white mt-6 text-lg font-bold">Date:</Text>
        <TouchableOpacity
          className="bg-gray-800 p-4 rounded-xl mt-2"
          onPress={() => setShowDatePicker(true)}
        >
          <Text className="text-white">{date.toDateString()}</Text>
        </TouchableOpacity>
        {showDatePicker && (
          <DateTimePicker value={date} mode="date" display="default" onChange={onDateChange} />
        )}

        {/* Time Picker */}
        <Text className="text-white mt-6 text-lg font-bold">Time:</Text>
        <TouchableOpacity
          className="bg-gray-800 p-4 rounded-xl mt-2"
          onPress={() => setShowTimePicker(true)}
        >
          <Text className="text-white">
            {date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </Text>
        </TouchableOpacity>
        {showTimePicker && (
          <DateTimePicker value={date} mode="time" display="default" onChange={onTimeChange} />
        )}

        {/* Cycle Picker */}
        {availableCycles.length > 0 && (
          <>
            <Text className="text-white mt-6 text-lg font-bold">Select Cycle:</Text>
            <View className="bg-gray-800 w-full rounded-xl mt-2">
              <Picker
                selectedValue={selectedCycle}
                onValueChange={(value) => setSelectedCycle(value)}
                style={{ color: "white" }}
              >
                {availableCycles.map((id, idx) => (
                  <Picker.Item key={idx} label={id} value={id} />
                ))}
              </Picker>
            </View>
            {/* Destination Picker */}
            <Text className="text-white mt-6 text-lg font-bold">Destination Location:</Text>
            <View className="bg-gray-800 w-full rounded-xl mt-2">
              <Picker
                selectedValue={selectedDestination}
                onValueChange={(value) => setSelectedDestination(value)}
                style={{ color: "white" }}
              >
                <Picker.Item label="Select Destination" value="" />
                {locations
                  .filter((loc) => loc.code !== selectedLocation)
                  .map((loc, idx) => (
                    <Picker.Item key={idx} label={loc.name} value={loc.code} />
                  ))}
              </Picker>
            </View>
          </>
        )}

        {/* Confirm Button */}
        <TouchableOpacity
          className="bg-primaryGreen w-full p-4 rounded-xl items-center mt-6 shadow-lg"
          onPress={handleBooking}
          disabled={!selectedCycle}
        >
          <Text className="text-white font-bold text-lg">
            {selectedCycle ? "✅ Confirm Booking" : "Select Location & Time First"}
          </Text>
        </TouchableOpacity>

        {/* Cancel */}
        <TouchableOpacity
          className="bg-red-600 w-full p-4 rounded-xl items-center mt-4 shadow-lg"
          onPress={() => router.push("/home")}
        >
          <Text className="text-white font-bold text-lg">❌ Cancel</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Navigation */}
      <View className="bg-gray-900 p-4 flex-row justify-between items-center">
        <TouchableOpacity className="flex-1 items-center" onPress={() => router.push("/home")}>
          <HomeIcon size={28} color="white" />
          <Text className="text-gray-400 mt-1">Home</Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex-1 items-center" onPress={() => router.push("/book")}>
          <BookmarkIcon size={28} color="#00C853" />
          <Text className="text-white mt-1">Book</Text>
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
          <UserIcon size={28} color="white" />
          <Text className="text-gray-400 mt-1">Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
