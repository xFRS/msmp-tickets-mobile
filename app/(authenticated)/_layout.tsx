import { useEffect } from "react";
import { Tabs, Redirect } from "expo-router";
import { View, Text, TouchableOpacity } from "react-native";
import { useQuery } from "@tanstack/react-query";
import {
  Home,
  Ticket,
  Inbox,
  Users,
  Settings,
  User,
} from "lucide-react-native";
import { useAuthStore, useIsAdmin } from "@/stores/authStore";
import { useAppStore } from "@/stores/appStore";
import { getInboxes } from "@/services/api";

export default function AuthenticatedLayout() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isLoading = useAuthStore((state) => state.isLoading);
  const isAdmin = useIsAdmin();
  const setInboxes = useAppStore((state) => state.setInboxes);

  // Fetch inboxes for navigation
  const { data: inboxes } = useQuery({
    queryKey: ["inboxes"],
    queryFn: getInboxes,
    enabled: isAuthenticated,
  });

  // Store inboxes in app state
  useEffect(() => {
    if (inboxes) {
      setInboxes(inboxes);
    }
  }, [inboxes, setInboxes]);

  // Redirect to login if not authenticated
  if (!isLoading && !isAuthenticated) {
    return <Redirect href="/login" />;
  }

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#1a1f2e",
        tabBarInactiveTintColor: "#9ca3af",
        tabBarStyle: {
          backgroundColor: "#ffffff",
          borderTopColor: "#e5e7eb",
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "500",
        },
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
      <Tabs.Screen
        name="dashboard"
        options={{
          title: "Dashboard",
          tabBarIcon: ({ color, size }) => <Home size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="tickets"
        options={{
          title: "Tickets",
          headerShown: false,
          tabBarIcon: ({ color, size }) => <Ticket size={size} color={color} />,
        }}
      />
      {isAdmin && (
        <Tabs.Screen
          name="(admin)"
          options={{
            title: "Admin",
            headerShown: false,
            tabBarIcon: ({ color, size }) => (
              <Settings size={size} color={color} />
            ),
          }}
        />
      )}
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => <User size={size} color={color} />,
        }}
      />
      {/* Hide admin tab for non-admins */}
      {!isAdmin && (
        <Tabs.Screen
          name="(admin)"
          options={{
            href: null,
          }}
        />
      )}
    </Tabs>
  );
}
