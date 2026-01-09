import { View, Text, ScrollView, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LogOut, Mail, Shield } from "lucide-react-native";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Button,
  Avatar,
  Badge,
} from "@/components/ui";
import { useAuthStore, useUser } from "@/stores/authStore";

export default function ProfileScreen() {
  const user = useUser();
  const signOut = useAuthStore((state) => state.signOut);

  const handleSignOut = () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: () => signOut(),
      },
    ]);
  };

  return (
    <SafeAreaView edges={["bottom"]} style={{ flex: 1, backgroundColor: "#f9fafb" }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16 }}
      >
        {/* Profile Card */}
        <Card style={{ marginBottom: 16 }}>
          <CardContent style={{ paddingTop: 24, alignItems: "center" }}>
            <Avatar src={user?.image} name={user?.name} size="lg" />
            <Text
              style={{
                fontSize: 20,
                fontWeight: "600",
                color: "#0a0f1a",
                marginTop: 12,
              }}
            >
              {user?.name || "User"}
            </Text>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginTop: 4,
              }}
            >
              <Mail size={14} color="#6b7280" style={{ marginRight: 4 }} />
              <Text style={{ fontSize: 14, color: "#6b7280" }}>
                {user?.email || "No email"}
              </Text>
            </View>
            <View style={{ marginTop: 12 }}>
              <Badge variant={user?.role === "ADMIN" ? "default" : "secondary"}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Shield size={12} color={user?.role === "ADMIN" ? "#f1f5f9" : "#1a1f2e"} style={{ marginRight: 4 }} />
                  <Text style={{ color: user?.role === "ADMIN" ? "#f1f5f9" : "#1a1f2e", fontSize: 12, fontWeight: "500" }}>
                    {user?.role || "AGENT"}
                  </Text>
                </View>
              </Badge>
            </View>
          </CardContent>
        </Card>

        {/* App Info */}
        <Card style={{ marginBottom: 16 }}>
          <CardHeader>
            <CardTitle>App Information</CardTitle>
          </CardHeader>
          <CardContent>
            <View style={{ gap: 12 }}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <Text style={{ fontSize: 14, color: "#6b7280" }}>Version</Text>
                <Text style={{ fontSize: 14, color: "#0a0f1a" }}>1.0.0</Text>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <Text style={{ fontSize: 14, color: "#6b7280" }}>
                  Build
                </Text>
                <Text style={{ fontSize: 14, color: "#0a0f1a" }}>1</Text>
              </View>
            </View>
          </CardContent>
        </Card>

        {/* Sign Out Button */}
        <Button variant="destructive" onPress={handleSignOut}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <LogOut size={18} color="#f1f5f9" style={{ marginRight: 8 }} />
            <Text style={{ color: "#f1f5f9", fontWeight: "500" }}>
              Sign Out
            </Text>
          </View>
        </Button>
      </ScrollView>
    </SafeAreaView>
  );
}
