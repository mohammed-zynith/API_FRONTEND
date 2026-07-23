import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, ActivityIndicator, Alert, Platform, KeyboardAvoidingView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState, useEffect } from "react";
import { useAuthStore } from "@/store/authStore";
import apiClient from "@/services/apiClient";
import { API_ENDPOINTS } from "@/constants/ApiConfig";
import * as ImagePicker from "expo-image-picker";
import { Camera, Save, ArrowLeft } from "lucide-react-native";
import { useAppColorScheme } from "@/hooks/useColorScheme";
import { router } from "expo-router";

export default function EditProfileScreen() {
  const user = useAuthStore((state) => state.user);
  const updateUser = useAuthStore((state) => state.updateUser);
  const { isDark } = useAppColorScheme();
  const [isSaving, setIsSaving] = useState(false);
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    phone_number: "",
    date_of_birth: "",
    gender: "",
    blood_group: "",
    height_cm: "",
    weight_kg: "",
  });
  const [image, setImage] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setForm({
        first_name: user.first_name || "",
        last_name: user.last_name || "",
        phone_number: user.phone_number || "",
        date_of_birth: user.profile?.date_of_birth || "",
        gender: user.profile?.gender || "",
        blood_group: user.profile?.blood_group || "",
        height_cm: user.profile?.height_cm ? String(user.profile.height_cm) : "",
        weight_kg: user.profile?.weight_kg ? String(user.profile.weight_kg) : "",
      });
      setImage(user.profile?.profile_picture_url || null);
    }
  }, [user]);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
    });
    if (!result.canceled) setImage(result.assets[0].uri);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      // Build regular JSON payload first (no multipart)
      const payload: any = {};
      
      Object.entries(form).forEach(([key, value]) => {
        if (value !== null && value !== undefined && value !== "") {
          payload[key] = value;
        }
      });

      let response;

      // If image is a local file (new upload), use multipart
      if (image && !image.startsWith("http")) {
        const formData = new FormData();
        
        // Append all text fields
        Object.entries(payload).forEach(([key, value]) => {
          formData.append(key, String(value));
        });

        // Append image file
        const filename = image.split("/").pop() || "profile.jpg";
        const match = /\.([a-zA-Z0-9]+)$/.exec(filename);
        const type = match ? `image/${match[1]}` : "image/jpeg";

        formData.append("profile_picture", {
          uri: image,
          name: filename,
          type,
        } as any);

        // IMPORTANT: Let axios set Content-Type automatically with boundary
        response = await apiClient.patch(API_ENDPOINTS.PROFILE, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          timeout: 60000, // Longer timeout for image upload
        });
      } else {
        // No new image — send as regular JSON (more reliable)
        response = await apiClient.patch(API_ENDPOINTS.PROFILE, payload, {
          timeout: 15000,
        });
      }

      updateUser(response.data.data);
      Alert.alert("Success", "Profile updated successfully!", [
        { text: "OK", onPress: () => router.back() }
      ]);
    } catch (error: any) {
      console.log("Profile update error:", error.message);
      console.log("Error response:", error.response?.data);
      console.log("Error status:", error.response?.status);
      Alert.alert("Error", error.response?.data?.message || error.message || "Failed to update profile.");
    } finally {
      setIsSaving(false);
    }
  };

  if (!user) return (
    <SafeAreaView className="flex-1 bg-background justify-center items-center" edges={["top"]}>
      <ActivityIndicator color="#3DB00F" />
    </SafeAreaView>
  );

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} className="flex-1">
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
          
          <View className="bg-primary p-6 pt-4 flex-row items-center">
            <TouchableOpacity onPress={() => router.back()} className="flex-row items-center">
              <ArrowLeft size={24} color="white" />
              <Text className="text-white text-xl font-bold ml-4">Edit Profile</Text>
            </TouchableOpacity>
          </View>

          <View className="items-center py-6">
            <TouchableOpacity onPress={pickImage} className="relative">
              <Image
                source={{ uri: image || "https://via.placeholder.com/150" }}
                className={`w-28 h-28 rounded-full border-4 ${isDark ? "border-surface" : "border-white"}`}
              />
              <View className={`absolute bottom-0 right-0 p-2 rounded-full shadow-md ${isDark ? "bg-surface" : "bg-white"}`}>
                <Camera size={18} color="#3DB00F" />
              </View>
            </TouchableOpacity>
          </View>

          <View className="px-6 space-y-4">
            <ProfileInput label="First Name" value={form.first_name} onChangeText={(v: string) => setForm({...form, first_name: v})} />
            <ProfileInput label="Last Name" value={form.last_name} onChangeText={(v: string) => setForm({...form, last_name: v})} />
            <ProfileInput label="Phone" value={form.phone_number} onChangeText={(v: string) => setForm({...form, phone_number: v})} keyboardType="phone-pad" />
            <ProfileInput label="Date of Birth (DD/MM/YYYY)" value={form.date_of_birth} onChangeText={(v: string) => setForm({...form, date_of_birth: v})} placeholder="DD/MM/YYYY" />
            <ProfileInput label="Gender" value={form.gender} onChangeText={(v: string) => setForm({...form, gender: v})} placeholder="male, female, or other" />
            <ProfileInput label="Blood Group" value={form.blood_group} onChangeText={(v: string) => setForm({...form, blood_group: v})} placeholder="A+, A-, B+, B-, etc." />
            <ProfileInput label="Height (cm)" value={form.height_cm} onChangeText={(v: string) => setForm({...form, height_cm: v})} keyboardType="numeric" />
            <ProfileInput label="Weight (kg)" value={form.weight_kg} onChangeText={(v: string) => setForm({...form, weight_kg: v})} keyboardType="numeric" />

            <TouchableOpacity className="bg-primary p-4 rounded-2xl items-center mt-6 flex-row justify-center shadow-lg" onPress={handleSave} disabled={isSaving}>
              <Save size={20} color="white" />
              <Text className="text-white font-bold text-lg ml-2">{isSaving ? "Saving..." : "Save Changes"}</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function ProfileInput({ label, value, onChangeText, keyboardType = "default", placeholder }: any) {
  return (
    <View className="mb-3">
      <Text className="text-textLight text-sm mb-1 ml-1">{label}</Text>
      <TextInput
        className="bg-surface p-4 rounded-2xl text-text shadow-sm border border-border"
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        placeholder={placeholder || ""}
        placeholderTextColor="#9CA3AF"
      />
    </View>
  );
}