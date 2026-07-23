import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, KeyboardAvoidingView, Platform } from "react-native";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useAuthStore } from "@/store/authStore";
import { Link } from "expo-router";
import { Mail, Lock, Eye, EyeOff } from "lucide-react-native";
import { FontAwesome } from "@expo/vector-icons";
import * as Google from "expo-auth-session/providers/google";
import * as WebBrowser from "expo-web-browser";
import * as AuthSession from "expo-auth-session";

WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { login, googleLogin } = useAuth();
  const isLoading = useAuthStore((state) => state.isLoading);
  const [errors, setErrors] = useState({ email: "", password: "" });

  const validateField = (field: string, value: string) => {
    let error = "";
    switch (field) {
      case "email":
        if (!value.trim()) error = "Email or username is required";
        else if (value.includes("@") && !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value))
          error = "Enter a valid email";
        break;
      case "password":
        if (!value.trim()) error = "Password is required";
        else if (value.length < 8) error = "Password must contain at least 8 characters";
        break;
    }
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const handleLogin = async () => {
    validateField("email", email);
    validateField("password", password);
    if (errors.email || errors.password || !email || !password) return;
    await login(email.trim(), password);
  };

  const [request, response, promptAsync] = Google.useAuthRequest({
    androidClientId: "939565543929-00b7ak9c8af6k8m8k9r5q90isssql871.apps.googleusercontent.com",
    webClientId: "939565543929-bvqhomeg8lmvecv57ngilrkpndf4pi27.apps.googleusercontent.com",
  });

  useEffect(() => {
    if (response?.type === "success") {
      const token = response.authentication?.idToken;
      if (token) googleLogin(token);
    }
  }, [response]);

  const isFormValid = email.trim() !== "" && password.trim() !== "" && errors.email === "" && errors.password === "";

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} className="flex-1 bg-background">
      <View className="flex-1 justify-center px-6">
        <View className="mb-10">
          <Text className="text-3xl font-bold text-text mb-2">Welcome Back!</Text>
          <Text className="text-textLight">Sign in to continue your fitness journey.</Text>
        </View>

        <View className="gap-2">
          <View className="bg-surface p-3 rounded-2xl flex-row items-center shadow-sm border border-border dark:border-border">
            <Mail size={20} color="#6B7280" />
            <TextInput
              className="flex-1 ml-3 text-text"
              placeholder="Email or Username"
              placeholderTextColor="#9CA3AF"
              autoCapitalize="none"
              value={email}
              onChangeText={(value) => { setEmail(value); validateField("email", value); }}
            />
          </View>
          {errors.email ? <Text className="text-red-500 text-xs ml-2">{errors.email}</Text> : null}

          <View className="bg-surface p-3 rounded-2xl flex-row items-center shadow-sm border border-border dark:border-border">
            <Lock size={20} color="#6B7280" />
            <TextInput
              className="flex-1 ml-3 text-text"
              placeholder="Password"
              placeholderTextColor="#9CA3AF"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={(value) => { setPassword(value); validateField("password", value); }}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              {showPassword ? <EyeOff size={20} color="#6B7280" /> : <Eye size={20} color="#6B7280" />}
            </TouchableOpacity>
          </View>
          {errors.password ? <Text className="text-red-500 text-xs ml-2">{errors.password}</Text> : null}

          <TouchableOpacity className="self-end mt-4" onPress={() => {}}>
            <Link href="/(auth)/forgot-password" asChild>
              <Text className="text-primary font-semibold">Forgot Password?</Text>
            </Link>
          </TouchableOpacity>

          <TouchableOpacity
            className={`p-4 rounded-2xl items-center mt-4 shadow-lg ${isFormValid ? "bg-primary" : "bg-gray-400 dark:bg-gray-600"}`}
            onPress={handleLogin}
            disabled={isLoading || !isFormValid}
          >
            {isLoading ? <ActivityIndicator color="white" /> : <Text className="text-white font-bold text-lg">Sign In</Text>}
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-surface dark:bg-surface border border-border dark:border-border p-4 rounded-2xl items-center mt-4 flex-row justify-center"
            onPress={() => promptAsync()}
          >
            <FontAwesome name="chrome" size={22} color="#4285F4" />
            <Text className="text-text font-bold ml-3">Continue with Google</Text>
          </TouchableOpacity>
        </View>

        <View className="flex-row justify-center mt-8">
          <Text className="text-textLight">Don't have an account? </Text>
          <Link href="/(auth)/signup" asChild>
            <Text className="text-primary font-bold">Sign Up</Text>
          </Link>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}