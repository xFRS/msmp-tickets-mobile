import { useState, useEffect } from "react";
import { View, Text, ScrollView, RefreshControl, ActivityIndicator, Switch } from "react-native";
import { useLocalSearchParams, Stack } from "expo-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { Card, CardHeader, CardTitle, CardContent, Input, Textarea, Button } from "@/components/ui";
import { getInbox, updateInbox } from "@/services/api";
import type { UpdateInboxRequest } from "@/types";

export default function EditInboxScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState<UpdateInboxRequest>({});
  const [hasChanges, setHasChanges] = useState(false);
  const [initialized, setInitialized] = useState(false);

  const { data: inbox, isLoading, refetch, isRefetching } = useQuery({
    queryKey: ["inbox", id],
    queryFn: () => getInbox(id!),
    enabled: !!id,
  });

  // Initialize form data when inbox loads
  useEffect(() => {
    if (inbox && !initialized) {
      setFormData({
        name: inbox.name,
        email: inbox.email,
        description: inbox.description || "",
        isActive: inbox.isActive,
        newTicketAutoReply: inbox.newTicketAutoReply || "",
        closeTicketAutoReply: inbox.closeTicketAutoReply || "",
      });
      setInitialized(true);
    }
  }, [inbox, initialized]);

  const updateMutation = useMutation({
    mutationFn: () => updateInbox(id!, formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inbox", id] });
      queryClient.invalidateQueries({ queryKey: ["inboxes"] });
      setHasChanges(false);
      Toast.show({
        type: "success",
        text1: "Inbox updated",
      });
    },
    onError: () => {
      Toast.show({
        type: "error",
        text1: "Failed to update inbox",
      });
    },
  });

  const handleChange = (key: keyof UpdateInboxRequest, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setHasChanges(true);
  };

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#1a1f2e" />
      </View>
    );
  }

  if (!inbox) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ fontSize: 16, color: "#6b7280" }}>Inbox not found</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: inbox.name }} />
      <SafeAreaView edges={["bottom"]} style={{ flex: 1, backgroundColor: "#f9fafb" }}>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 16 }}
          refreshControl={
            <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
          }
        >
          {/* Basic Info */}
          <Card style={{ marginBottom: 16 }}>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent>
              <Input
                label="Name"
                value={formData.name || ""}
                onChangeText={(v) => handleChange("name", v)}
                containerStyle={{ marginBottom: 16 }}
              />
              <Input
                label="Email"
                value={formData.email || ""}
                onChangeText={(v) => handleChange("email", v)}
                keyboardType="email-address"
                autoCapitalize="none"
                containerStyle={{ marginBottom: 16 }}
              />
              <Textarea
                label="Description"
                value={formData.description || ""}
                onChangeText={(v) => handleChange("description", v)}
                rows={2}
                containerStyle={{ marginBottom: 16 }}
              />
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Text style={{ fontSize: 14, fontWeight: "500", color: "#0a0f1a" }}>
                  Active
                </Text>
                <Switch
                  value={formData.isActive}
                  onValueChange={(v) => handleChange("isActive", v)}
                  trackColor={{ false: "#d1d5db", true: "#1a1f2e" }}
                />
              </View>
            </CardContent>
          </Card>

          {/* Auto-Reply Templates */}
          <Card style={{ marginBottom: 16 }}>
            <CardHeader>
              <CardTitle>Auto-Reply Templates</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                label="New Ticket Auto-Reply"
                value={formData.newTicketAutoReply || ""}
                onChangeText={(v) => handleChange("newTicketAutoReply", v)}
                rows={4}
                placeholder="Template for new ticket confirmations..."
                containerStyle={{ marginBottom: 16 }}
              />
              <Textarea
                label="Close Ticket Auto-Reply"
                value={formData.closeTicketAutoReply || ""}
                onChangeText={(v) => handleChange("closeTicketAutoReply", v)}
                rows={4}
                placeholder="Template for ticket closure notifications..."
              />
              <Text style={{ fontSize: 12, color: "#6b7280", marginTop: 8 }}>
                Available variables: {"{{ticketNumber}}"}, {"{{subject}}"}, {"{{requesterName}}"}
              </Text>
            </CardContent>
          </Card>

          {/* Save Button */}
          <Button
            onPress={() => updateMutation.mutate()}
            disabled={!hasChanges || updateMutation.isPending}
            isLoading={updateMutation.isPending}
          >
            Save Changes
          </Button>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}
