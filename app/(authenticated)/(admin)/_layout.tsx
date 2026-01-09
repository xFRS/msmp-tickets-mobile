import { Stack, Redirect } from "expo-router";
import { useIsAdmin } from "@/stores/authStore";

export default function AdminLayout() {
  const isAdmin = useIsAdmin();

  // Redirect non-admins
  if (!isAdmin) {
    return <Redirect href="/(authenticated)/dashboard" />;
  }

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#ffffff",
        },
        headerTitleStyle: {
          color: "#0a0f1a",
          fontWeight: "600",
        },
        headerShadowVisible: true,
      }}
    >
      <Stack.Screen
        name="inboxes"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="users"
        options={{
          title: "Users",
        }}
      />
      <Stack.Screen
        name="settings"
        options={{
          title: "Settings",
        }}
      />
    </Stack>
  );
}
