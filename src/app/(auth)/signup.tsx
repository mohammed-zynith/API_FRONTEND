import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useAuthStore } from "@/store/authStore";
import { Link, router } from "expo-router";
import { Mail, Lock, User, Phone, Eye, EyeOff, ArrowLeft } from "lucide-react-native";
import { useAppColorScheme } from "@/hooks/useColorScheme";

export default function SignupScreen() {
  const [form, setForm] = useState({
    email: "", username: "", first_name: "", last_name: "",
    phone_number: "", password: "", password2: "",
  });
  const [errors, setErrors] = useState({
    email: "", username: "", first_name: "", last_name: "",
    phone_number: "", password: "", password2: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const { signup } = useAuth();
  const isLoading = useAuthStore((state) => state.isLoading);

    const { isDark } = useAppColorScheme();

  const validateField = (field: string, value: string) => {
    let error = "";
    switch (field) {
      case "email":
        if (!value.trim()) error = "Email is required";
        else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) error = "Enter a valid email";
        break;
      case "username":
        if (!value.trim()) error = "Username is required";
        else if (value.length < 4) error = "Minimum 4 characters";
        break;
      case "first_name": if (!value.trim()) error = "First name is required"; break;
      case "last_name": if (!value.trim()) error = "Last name is required"; break;
      case "phone_number":
        if (!/^[0-9]{10}$/.test(value)) error = "Enter a valid 10-digit phone number";
        break;
      case "password":
        if (value.length < 8) error = "Minimum 8 characters";
        else if (!/(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[#@$!%*?&])/.test(value))
          error = "Must contain uppercase, lowercase, number and special character";
        break;
      case "password2":
        if (value !== form.password) error = "Passwords do not match";
        break;
    }
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    validateField(field, value);
    if (field === "password") validateField("password2", form.password2);
  };

  const handleSignup = async () => {
    const result = await signup(form);
    if (result.success) {
      router.push({ pathname: "/(auth)/verify-otp", params: { email: form.email } });
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} className="flex-1 bg-background">
      <ScrollView className="flex-1 px-6" contentContainerStyle={{ paddingVertical: 40 }}>
        <View className="mb-8">
        <TouchableOpacity
          onPress={() => router.back()}
          className="flex-row items-center mb-6"
        >
          <ArrowLeft
            size={24}
            color={isDark ? "#F1F5F9" : "#1F2937"}
          />

          <Text className="text-3xl font-bold text-text ml-3">
            Create Account
          </Text>
        </TouchableOpacity>
          <Text className="text-textLight">Start your journey today.</Text>
        </View>

        <View className="gap-1.5">
          <InputField icon={<Mail size={20} color="#6B7280" />} placeholder="Email" value={form.email}
            onChangeText={(v: string) => handleChange("email", v.replace(/\s/g, ""))} keyboardType="email-address" />
          {errors.email ? <Text className="text-red-500 text-xs ml-2">{errors.email}</Text> : null}

          <InputField icon={<User size={20} color="#6B7280" />} placeholder="Username" value={form.username}
            onChangeText={(v: string) => handleChange("username", v.replace(/\s/g, ""))} maxLength={24} />
          {errors.username ? <Text className="text-red-500 text-xs ml-2">{errors.username}</Text> : null}

          <View className="flex-row gap-1">
            <View className="flex-1">
              <InputField icon={<User size={20} color="#6B7280" />} placeholder="First Name" value={form.first_name}
                onChangeText={(v: string) => handleChange("first_name", v)} />
              {errors.first_name ? <Text className="text-red-500 text-xs ml-2">{errors.first_name}</Text> : null}
            </View>
            <View className="flex-1">
              <InputField icon={<User size={20} color="#6B7280" />} placeholder="Last Name" value={form.last_name}
                onChangeText={(v: string) => handleChange("last_name", v)} />
              {errors.last_name ? <Text className="text-red-500 text-xs ml-2">{errors.last_name}</Text> : null}
            </View>
          </View>

          <InputField icon={<Phone size={20} color="#6B7280" />} placeholder="Phone Number" value={form.phone_number}
            onChangeText={(v: string) => handleChange("phone_number", v)} keyboardType="phone-pad" maxLength={10} />
          {errors.phone_number ? <Text className="text-red-500 text-xs ml-2">{errors.phone_number}</Text> : null}

          <View className="bg-surface p-4 rounded-2xl flex-row items-center shadow-sm border border-border dark:border-border">
            <Lock size={20} color="#6B7280" />
            <TextInput className="flex-1 ml-3 text-text" placeholder="Password" secureTextEntry={!showPassword}
              value={form.password} onChangeText={(v: string) => handleChange("password", v)} />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              {showPassword ? <EyeOff size={20} color="#6B7280" /> : <Eye size={20} color="#6B7280" />}
            </TouchableOpacity>
          </View>
          {errors.password ? <Text className="text-red-500 text-xs ml-2">{errors.password}</Text> : null}

          <View className="bg-surface p-4 rounded-2xl flex-row items-center shadow-sm border border-border dark:border-border">
            <Lock size={20} color="#6B7280" />
            <TextInput className="flex-1 ml-3 text-text" placeholder="Confirm Password" secureTextEntry={!showPassword2}
              value={form.password2} onChangeText={(v: string) => handleChange("password2", v)} />
            <TouchableOpacity onPress={() => setShowPassword2(!showPassword2)}>
              {showPassword2 ? <EyeOff size={20} color="#6B7280" /> : <Eye size={20} color="#6B7280" />}
            </TouchableOpacity>
          </View>
          {errors.password2 ? <Text className="text-red-500 text-xs ml-2">{errors.password2}</Text> : null}

          <TouchableOpacity className="bg-primary p-4 rounded-2xl items-center mt-6 shadow-lg" onPress={handleSignup} disabled={isLoading}>
            {isLoading ? <ActivityIndicator color="white" /> : <Text className="text-white font-bold text-lg">Sign Up</Text>}
          </TouchableOpacity>
        </View>

        <View className="flex-row justify-center mt-8">
          <Text className="text-textLight">Already have an account? </Text>
          <Link href="/(auth)/login" asChild>
            <Text className="text-primary font-bold">Sign In</Text>
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function InputField({ icon, placeholder, value, onChangeText, secureTextEntry = false, keyboardType = "default", maxLength }: any) {
  return (
    <View className="bg-surface p-4 rounded-2xl flex-row items-center shadow-sm border border-border dark:border-border">
      {icon}
      <TextInput className="flex-1 ml-3 text-text" placeholder={placeholder} placeholderTextColor="#9CA3AF"
        value={value} onChangeText={onChangeText} secureTextEntry={secureTextEntry} keyboardType={keyboardType} maxLength={maxLength} />
    </View>
  );
}