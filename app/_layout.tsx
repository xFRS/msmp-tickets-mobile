import { useEffect, useState } from "react";
import { View, Text } from "react-native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Toast from "react-native-toast-message";
import { useAuthStore } from "@/stores/authStore";
import "../global.css";

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 1000 * 60 * 5, // 5 minutes
    },
  },
});

// Error boundary component
function ErrorFallback({ error }: { error: Error }) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 20 }}>
      <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>
        Something went wrong
      </Text>
      <Text style={{ fontSize: 14, color: "#666", textAlign: "center" }}>
        {error.message}
      </Text>
    </View>
  );
}

export default function RootLayout() {
  const [error, setError] = useState<Error | null>(null);
  const initialize = useAuthStore((state) => state.initialize);

  useEffect(() => {
    const init = async () => {
      try {
        await initialize();
      } catch (err) {
        console.error("Init error:", err);
        setError(err instanceof Error ? err : new Error("Unknown error"));
      }
    };
    init();
  }, [initialize]);

  if (error) {
    return <ErrorFallback error={error} />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <StatusBar style="auto" />
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="login" />
          <Stack.Screen name="(authenticated)" />
        </Stack>
        <Toast />
      </GestureHandlerRootView>
    </QueryClientProvider>
  );
}
