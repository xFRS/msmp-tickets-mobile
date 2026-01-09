import { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
} from "react-native";
import { Redirect } from "expo-router";
import Toast from "react-native-toast-message";
import { useAuthStore } from "@/stores/authStore";

export default function LoginScreen() {
  const [isSigningIn, setIsSigningIn] = useState(false);
  const signIn = useAuthStore((state) => state.signIn);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  // Redirect if already authenticated
  if (isAuthenticated) {
    return <Redirect href="/(authenticated)/dashboard" />;
  }

  const handleSignIn = async () => {
    setIsSigningIn(true);

    const result = await signIn();

    if (!result.success) {
      Toast.show({
        type: "error",
        text1: "Sign In Failed",
        text2: result.error || "Please try again",
      });
    }

    setIsSigningIn(false);
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 items-center justify-center p-6">
        {/* Logo and Title */}
        <View className="items-center mb-12">
          <View className="w-20 h-20 bg-primary rounded-2xl items-center justify-center mb-6">
            <Text className="text-primary-foreground text-3xl font-bold">
              M
            </Text>
          </View>
          <Text className="text-2xl font-bold text-foreground mb-2">
            MSMP Ticket System
          </Text>
          <Text className="text-muted-foreground text-center">
            Sign in to access the ticket dashboard
          </Text>
        </View>

        {/* Sign In Card */}
        <View className="w-full max-w-sm bg-card border border-border rounded-xl p-6 shadow-sm">
          <Text className="text-lg font-semibold text-foreground mb-2">
            Welcome Back
          </Text>
          <Text className="text-muted-foreground mb-6">
            Use your Microsoft account to sign in
          </Text>

          {/* Microsoft Sign In Button */}
          <TouchableOpacity
            onPress={handleSignIn}
            disabled={isSigningIn}
            className="flex-row items-center justify-center bg-[#2f2f2f] rounded-lg py-3 px-4"
            activeOpacity={0.8}
          >
            {isSigningIn ? (
              <ActivityIndicator color="#ffffff" size="small" />
            ) : (
              <>
                {/* Microsoft Logo */}
                <View className="flex-row mr-3">
                  <View className="w-2.5 h-2.5 bg-[#f25022] mr-0.5" />
                  <View className="w-2.5 h-2.5 bg-[#7fba00]" />
                  <View className="w-2.5 h-2.5 bg-[#00a4ef] mr-0.5 mt-0.5" />
                  <View className="w-2.5 h-2.5 bg-[#ffb900] mt-0.5" />
                </View>
                <Text className="text-white font-medium">
                  Sign in with Microsoft
                </Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View className="mt-8">
          <Text className="text-muted-foreground text-sm text-center">
            By signing in, you agree to our Terms of Service
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
