import { View, Text, FlatList, TouchableOpacity, RefreshControl, ActivityIndicator } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link } from "expo-router";
import { Mail, ChevronRight, Users, Ticket } from "lucide-react-native";
import { Card, CardContent, Badge } from "@/components/ui";
import { getInboxes } from "@/services/api";
import type { Inbox } from "@/types";

function InboxItem({ inbox }: { inbox: Inbox }) {
  return (
    <Link href={`/(authenticated)/(admin)/inboxes/${inbox.id}`} asChild>
      <TouchableOpacity activeOpacity={0.7}>
        <Card style={{ marginBottom: 12 }}>
          <CardContent style={{ paddingTop: 16 }}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              {/* Color indicator */}
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: inbox.color || "#e5e7eb",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 12,
                }}
              >
                <Mail size={20} color="#ffffff" />
              </View>

              {/* Info */}
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                  <Text style={{ fontSize: 16, fontWeight: "600", color: "#0a0f1a" }}>
                    {inbox.name}
                  </Text>
                  <Badge variant={inbox.isActive ? "secondary" : "outline"}>
                    {inbox.isActive ? "Active" : "Inactive"}
                  </Badge>
                </View>
                <Text style={{ fontSize: 13, color: "#6b7280", marginTop: 2 }}>
                  {inbox.email}
                </Text>

                {/* Stats */}
                <View style={{ flexDirection: "row", alignItems: "center", marginTop: 8, gap: 16 }}>
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Ticket size={14} color="#9ca3af" />
                    <Text style={{ fontSize: 12, color: "#9ca3af", marginLeft: 4 }}>
                      {inbox._count?.tickets || 0} tickets
                    </Text>
                  </View>
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Users size={14} color="#9ca3af" />
                    <Text style={{ fontSize: 12, color: "#9ca3af", marginLeft: 4 }}>
                      {inbox._count?.userAccess || 0} agents
                    </Text>
                  </View>
                </View>
              </View>

              <ChevronRight size={20} color="#9ca3af" />
            </View>
          </CardContent>
        </Card>
      </TouchableOpacity>
    </Link>
  );
}

export default function InboxesScreen() {
  const { data: inboxes, isLoading, refetch, isRefetching } = useQuery({
    queryKey: ["inboxes"],
    queryFn: getInboxes,
  });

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
        data={inboxes || []}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <InboxItem inbox={item} />}
        contentContainerStyle={{ padding: 16 }}
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
        }
        ListEmptyComponent={
          <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 40 }}>
            <Mail size={48} color="#d1d5db" />
            <Text style={{ fontSize: 16, color: "#6b7280", marginTop: 16 }}>
              No inboxes yet
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
