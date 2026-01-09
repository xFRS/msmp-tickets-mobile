import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Settings, Mail, Bell, Database } from "lucide-react-native";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui";

export default function SettingsScreen() {
  return (
    <SafeAreaView edges={["bottom"]} style={{ flex: 1, backgroundColor: "#f9fafb" }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16 }}
      >
        <View style={{ marginBottom: 24 }}>
          <Text style={{ fontSize: 14, color: "#6b7280" }}>
            System settings are managed from the web dashboard. This screen shows read-only information.
          </Text>
        </View>

        {/* System Info */}
        <Card style={{ marginBottom: 16 }}>
          <CardHeader>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Database size={18} color="#0a0f1a" />
              <CardTitle style={{ marginLeft: 8 }}>System Information</CardTitle>
            </View>
          </CardHeader>
          <CardContent>
            <View style={{ gap: 12 }}>
              <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                <Text style={{ fontSize: 14, color: "#6b7280" }}>API Status</Text>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <View
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: "#22c55e",
                      marginRight: 6,
                    }}
                  />
                  <Text style={{ fontSize: 14, color: "#22c55e" }}>Connected</Text>
                </View>
              </View>
              <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                <Text style={{ fontSize: 14, color: "#6b7280" }}>App Version</Text>
                <Text style={{ fontSize: 14, color: "#0a0f1a" }}>1.0.0</Text>
              </View>
            </View>
          </CardContent>
        </Card>

        {/* Email Settings */}
        <Card style={{ marginBottom: 16 }}>
          <CardHeader>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Mail size={18} color="#0a0f1a" />
              <CardTitle style={{ marginLeft: 8 }}>Email Integration</CardTitle>
            </View>
            <CardDescription>
              Email settings are configured in the web dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Text style={{ fontSize: 14, color: "#6b7280" }}>
              Microsoft Graph integration is used for email-to-ticket conversion and sending replies.
            </Text>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Bell size={18} color="#0a0f1a" />
              <CardTitle style={{ marginLeft: 8 }}>Notifications</CardTitle>
            </View>
            <CardDescription>Push notifications coming soon</CardDescription>
          </CardHeader>
          <CardContent>
            <Text style={{ fontSize: 14, color: "#6b7280" }}>
              Push notification support for new tickets and updates will be available in a future update.
            </Text>
          </CardContent>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}
