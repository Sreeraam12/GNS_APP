import { View, Text, TextInput, TouchableOpacity, Image, StatusBar, Alert } from "react-native";
import { useEffect, useState } from "react";
import * as ImagePicker from "expo-image-picker";
import * as SecureStore from "expo-secure-store";
import * as FileSystem from "expo-file-system";
import axios from "axios";
import { router } from "expo-router";

export default function EditProfile() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [image, setImage] = useState(null); // local URI
    const [imageBase64, setImageBase64] = useState(null); // base64 string

    useEffect(() => {
        const loadUser = async () => {
            const storedUsername = await SecureStore.getItemAsync("user_username");
            const storedEmail = await SecureStore.getItemAsync("user_email");
            setUsername(storedUsername || "");
            setEmail(storedEmail || "");
        };
        loadUser();
    }, []);

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1], // square crop
            quality: 0.7,
        });

        if (!result.canceled) {
            const uri = result.assets[0].uri;
            setImage(uri);

            const base64 = await FileSystem.readAsStringAsync(uri, {
                encoding: FileSystem.EncodingType.Base64,
            });

            // Add data URI prefix
            const fileExtension = uri.split('.').pop(); // Try to guess the MIME type
            const mimeType = fileExtension === 'png' ? 'image/png' : 'image/jpeg';

            setImageBase64(`data:${mimeType};base64,${base64}`);
        }
    };

    const handleSubmit = async () => {
        if (!username) {
            Alert.alert("Missing Info", "Username is required.");
            return;
        }

        try {
            await axios.put("https://backend-gns-cycle-portal.onrender.com/user/updateProfile", {
                username,
                email,
                profilePic: imageBase64, // Base64 string
            });

            await SecureStore.setItemAsync("user_username", username);
            Alert.alert("Success", "Profile updated successfully!");
            router.back();
        } catch (error) {
            console.error(error);
            Alert.alert("Error", error?.response?.data?.message || "Update failed.");
        }
    };

    return (
        <View className="flex-1 bg-primaryBlack items-center p-5">
            <StatusBar backgroundColor="#00C853" barStyle="light-content" />

            <Text className="text-primaryGreen text-2xl font-bold mt-10 mb-4">Edit Profile</Text>

            <TouchableOpacity onPress={pickImage}>
                <Image
                    source={
                        image ? { uri: image } : require("../assets/images/logo.png")
                    }
                    className="w-32 h-32 rounded-xl mb-6"
                />
                <Text className="text-secondary-lightGray text-center mb-2">
                    Tap to change profile picture
                </Text>
            </TouchableOpacity>

            <TextInput
                className="w-full bg-gray-800 text-white p-3 rounded-lg mb-4"
                placeholder="Username"
                placeholderTextColor="gray"
                value={username}
                onChangeText={setUsername}
            />

            <TouchableOpacity
                className="bg-primaryGreen w-full p-3 rounded-lg items-center mt-2"
                onPress={handleSubmit}
            >
                <Text className="text-white font-bold">💾 Save Changes</Text>
            </TouchableOpacity>
        </View>
    );
}
