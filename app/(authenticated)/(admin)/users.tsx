import { View, Text, FlatList, TouchableOpacity, RefreshControl, ActivityIndicator, Alert } from "react-native";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { Shield, ChevronDown } from "lucide-react-native";
import { Card, CardContent, Avatar, Badge } from "@/components/ui";
import { getUsers, updateUser } from "@/services/api";
import type { User, UserRole } from "@/types";
import { useState } from "react";

function UserItem({ user, onUpdateRole }: { user: User; onUpdateRole: (role: UserRole) => void }) {
  const [showRolePicker, setShowRolePicker] = useState(false);

  return (
    <Card style={{ marginBottom: 12 }}>
      <CardContent style={{ paddingTop: 16 }}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Avatar src={user.image} name={user.name} size="lg" />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={{ fontSize: 16, fontWeight: "600", color: "#0a0f1a" }}>
              {user.name || "Unknown"}
            </Text>
            <Text style={{ fontSize: 13, color: "#6b7280", marginTop: 2 }}>
              {user.email}
            </Text>
          </View>

          {/* Role selector */}
          <View>
            <TouchableOpacity
              onPress={() => setShowRolePicker(!showRolePicker)}
              style={{
                flexDirection: "row",
                alignItems: "center",
                paddingHorizontal: 12,
                paddingVertical: 6,
                backgroundColor: user.role === "ADMIN" ? "#1a1f2e" : "#f3f4f6",
                borderRadius: 20,
              }}
            >
              <Shield size={14} color={user.role === "ADMIN" ? "#ffffff" : "#6b7280"} />
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "500",
                  color: user.role === "ADMIN" ? "#ffffff" : "#6b7280",
                  marginLeft: 4,
                }}
              >
                {user.role}
              </Text>
              <ChevronDown size={14} color={user.role === "ADMIN" ? "#ffffff" : "#6b7280"} style={{ marginLeft: 4 }} />
            </TouchableOpacity>

            {showRolePicker && (
              <View
                style={{
                  position: "absolute",
                  top: 40,
                  right: 0,
                  backgroundColor: "#ffffff",
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor: "#e5e7eb",
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 4,
                  elevation: 3,
                  zIndex: 10,
                }}
              >
                {(["ADMIN", "AGENT"] as UserRole[]).map((role) => (
                  <TouchableOpacity
                    key={role}
                    onPress={() => {
                      onUpdateRole(role);
                      setShowRolePicker(false);
                    }}
                    style={{
                      paddingHorizontal: 16,
                      paddingVertical: 10,
                      backgroundColor: user.role === role ? "#f3f4f6" : "#ffffff",
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 14,
                        color: user.role === role ? "#1a1f2e" : "#6b7280",
                        fontWeight: user.role === role ? "500" : "400",
                      }}
                    >
                      {role}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>

        {!user.isActive && (
          <View style={{ marginTop: 8 }}>
            <Badge variant="destructive">Inactive</Badge>
          </View>
        )}
      </CardContent>
    </Card>
  );
}

export default function UsersScreen() {
  const queryClient = useQueryClient();

  const { data: users, isLoading, refetch, isRefetching } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, role }: { id: string; role: UserRole }) =>
      updateUser(id, { role }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      Toast.show({
        type: "success",
        text1: "User role updated",
      });
    },
    onError: () => {
      Toast.show({
        type: "error",
        text1: "Failed to update user",
      });
    },
  });

  const handleUpdateRole = (userId: string, currentRole: UserRole, newRole: UserRole) => {
    if (currentRole === newRole) return;

    Alert.alert(
      "Change Role",
      `Are you sure you want to change this user's role to ${newRole}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Change",
          onPress: () => updateMutation.mutate({ id: userId, role: newRole }),
        },
      ]
    );
  };

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#1a1f2e" />
      </View>
    );
  }

  return (
    <SafeAreaView edges={["bottom"]} style={{ flex: 1, backgroundColor: "#f9fafb" }}>
      <FlatList
        data={users || []}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <UserItem
            user={item}
            onUpdateRole={(role) => handleUpdateRole(item.id, item.role, role)}
          />
        )}
        contentContainerStyle={{ padding: 16 }}
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
        }
        ListEmptyComponent={
          <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 40 }}>
            <Text style={{ fontSize: 16, color: "#6b7280" }}>No users found</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
