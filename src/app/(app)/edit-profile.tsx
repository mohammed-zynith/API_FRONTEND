import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
  Alert,
  Platform,
  KeyboardAvoidingView,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useState, useEffect } from "react";

import { Picker } from "@react-native-picker/picker";
import DateTimePicker from "@react-native-community/datetimepicker";

import { useAuthStore } from "@/store/authStore";
import apiClient from "@/services/apiClient";
import { API_ENDPOINTS } from "@/constants/ApiConfig";
import * as ImagePicker from "expo-image-picker";

import {
  Camera,
  Save,
  ArrowLeft,
  Calendar,
} from "lucide-react-native";

import { useAppColorScheme } from "@/hooks/useColorScheme";
import { router } from "expo-router";

const GENDER_OPTIONS = [
  { label: "Male", value: "Male" },
  { label: "Female", value: "Female" },
  { label: "Other", value: "Other" },
];

const BLOOD_GROUP_OPTIONS = [
  { label: "A+", value: "A+" },
  { label: "A-", value: "A-" },
  { label: "B+", value: "B+" },
  { label: "B-", value: "B-" },
  { label: "AB+", value: "AB+" },
  { label: "AB-", value: "AB-" },
  { label: "O+", value: "O+" },
  { label: "O-", value: "O-" },
];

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
    distance_unit: "km",
  });
  const [image, setImage] = useState<string | null>(null);

  const [showDatePicker, setShowDatePicker] = useState(false);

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
        distance_unit: user.profile?.distance_unit || "km",
      });
      // Parse existing date

      setImage(user.profile?.profile_picture_url || null);
    }
  }, [user]);


const pickImage = async () => {
  const permission =
    await ImagePicker.requestMediaLibraryPermissionsAsync();

  if (!permission.granted) {
    Alert.alert(
      "Permission Required",
      "Please allow gallery permission."
    );
    return;
  }

  const result =
    await ImagePicker.launchImageLibraryAsync({
      mediaTypes:
        ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

  if (!result.canceled) {
    setImage(result.assets[0].uri);
  }
};

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const payload: any = {};
      if (form.first_name) payload.first_name = form.first_name;
      if (form.last_name) payload.last_name = form.last_name;
      if (form.phone_number) payload.phone_number = form.phone_number;
      if (form.date_of_birth) payload.date_of_birth = form.date_of_birth;
      if (form.gender) payload.gender = form.gender;
      if (form.blood_group) payload.blood_group = form.blood_group;
      if (form.height_cm) payload.height_cm = Number(form.height_cm);
      if (form.weight_kg) payload.weight_kg = Number(form.weight_kg);
      if (form.distance_unit) payload.distance_unit = form.distance_unit;

      console.log("📤 Sending payload:", JSON.stringify(payload, null, 2));

      const response = await apiClient.patch(API_ENDPOINTS.PROFILE, payload, {
        headers: { "Content-Type": "application/json" },
        timeout: 15000,
      });

      console.log("✅ Response:", JSON.stringify(response.data, null, 2));
      updateUser(response.data.data || response.data);
      Alert.alert("Success", "Profile updated successfully!", [
        { text: "OK", onPress: () => router.back() }
      ]);
    } catch (error: any) {
      console.log("❌ Profile update error:", error.message);
      console.log("❌ Error response:", JSON.stringify(error.response?.data, null, 2));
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
                source={{ uri: image ?? "https://via.placeholder.com/150" }}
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
            
{/* Date of Birth */}

            <View className="mb-3">
              <Text className="text-textLight text-sm mb-1 ml-1">
                Date of Birth
              </Text>

              <TouchableOpacity
                onPress={() => setShowDatePicker(true)}
                className="bg-surface p-4 rounded-2xl border border-border flex-row items-center"
              >
                <Calendar size={20} color="#6B7280" />

                <Text
                  className={`ml-3 flex-1 ${
                    form.date_of_birth
                      ? "text-text"
                      : "text-textLight"
                  }`}
                >
                  {form.date_of_birth || "Select Date"}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Gender */}

            <View className="mb-3">
              <Text className="text-textLight text-sm mb-1 ml-1">
                Gender
              </Text>

              <View className="bg-surface rounded-2xl border border-border overflow-hidden">
                <Picker
                  selectedValue={form.gender}
                    dropdownIconColor={isDark ? "#FFFFFF" : "#000000"}
                    style={{
                      color: isDark ? "#FFFFFF" : "#000000",
                      backgroundColor: isDark ? "#1F2937" : "#FFFFFF",
                    }}
                  onValueChange={(itemValue) =>
                    setForm({
                      ...form,
                      gender: itemValue,
                    })
                  }
                >
                  <Picker.Item
                    label="Select Gender"
                    value=""
                  />

                  {GENDER_OPTIONS.map((item) => (
                    <Picker.Item
                      key={item.value}
                      label={item.label}
                      value={item.value}
                    />
                  ))}
                </Picker>
              </View>
            </View>

            {/* Blood Group */}

            <View className="mb-3">
              <Text className="text-textLight text-sm mb-1 ml-1">
                Blood Group
              </Text>

              <View className="bg-surface rounded-2xl border border-border overflow-hidden">
                <Picker
                  selectedValue={form.blood_group}
                  dropdownIconColor={isDark ? "#FFFFFF" : "#000000"}
                  style={{
                    color: isDark ? "#FFFFFF" : "#000000",
                    backgroundColor: isDark ? "#1F2937" : "#FFFFFF",
                  }}
                  onValueChange={(itemValue) =>
                    setForm({
                      ...form,
                      blood_group: itemValue,
                    })
                  }
                >
                  <Picker.Item
                    label="Select Blood Group"
                    value=""
                  />

                  {BLOOD_GROUP_OPTIONS.map((item) => (
                    <Picker.Item
                      key={item.value}
                      label={item.label}
                      value={item.value}
                    />
                  ))}
                </Picker>
              </View>
            </View>

            <ProfileInput label="Height (cm)" value={form.height_cm} onChangeText={(v: string) => setForm({...form, height_cm: v})} keyboardType="numeric" />
            <ProfileInput label="Weight (kg)" value={form.weight_kg} onChangeText={(v: string) => setForm({...form, weight_kg: v})} keyboardType="numeric" />

            <TouchableOpacity className="bg-primary p-4 rounded-2xl items-center mt-6 flex-row justify-center" onPress={handleSave} disabled={isSaving}>
              <Save size={20} color="white" />
              <Text className="text-white font-bold text-lg ml-2">{isSaving ? "Saving..." : "Save Changes"}</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
{showDatePicker && (
  <DateTimePicker
    value={
      form.date_of_birth
        ? new Date(form.date_of_birth)
        : new Date()
    }
    mode="date"
    display="default"
    maximumDate={new Date()}
    onValueChange={(
      event,
      selectedDate
    ) => {
      setShowDatePicker(false);

      if (!selectedDate) return;

      const year = selectedDate.getFullYear();
      const month = String(selectedDate.getMonth() + 1).padStart(2, "0");
      const day = String(selectedDate.getDate()).padStart(2, "0");

      setForm((prev) => ({
        ...prev,
        date_of_birth: `${year}-${month}-${day}`,
      }));
    }}
  />
)}       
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