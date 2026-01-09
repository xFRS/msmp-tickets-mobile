import { View, Text, ScrollView, RefreshControl, ActivityIndicator } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link } from "expo-router";
import {
  Ticket,
  Clock,
  CheckCircle,
  AlertTriangle,
  ChevronRight,
} from "lucide-react-native";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  StatusBadge,
  PriorityBadge,
  InboxBadge,
  Avatar,
} from "@/components/ui";
import { useUser } from "@/stores/authStore";
import { getTickets } from "@/services/api";
import { formatRelativeTime } from "@/utils/formatters";
import type { Ticket as TicketType } from "@/types";

// Stats card component
function StatCard({
  title,
  value,
  icon: Icon,
  color,
}: {
  title: string;
  value: number;
  icon: React.ComponentType<{ size: number; color: string }>;
  color: string;
}) {
  return (
    <Card style={{ flex: 1 }}>
      <CardContent style={{ paddingTop: 16 }}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View>
            <Text
              style={{
                fontSize: 24,
                fontWeight: "700",
                color: "#0a0f1a",
              }}
            >
              {value}
            </Text>
            <Text
              style={{
                fontSize: 12,
                color: "#6b7280",
                marginTop: 2,
              }}
            >
              {title}
            </Text>
          </View>
          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: `${color}20`,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon size={20} color={color} />
          </View>
        </View>
      </CardContent>
    </Card>
  );
}

// Recent ticket item
function RecentTicketItem({ ticket }: { ticket: TicketType }) {
  return (
    <Link href={`/(authenticated)/tickets/${ticket.id}`} asChild>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingVertical: 12,
          borderBottomWidth: 1,
          borderBottomColor: "#f3f4f6",
        }}
      >
        <View style={{ flex: 1 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
              marginBottom: 4,
            }}
          >
            <Text style={{ fontSize: 12, color: "#6b7280" }}>
              #{ticket.ticketNumber}
            </Text>
            <InboxBadge name={ticket.inbox.name} color={ticket.inbox.color} />
          </View>
          <Text
            numberOfLines={1}
            style={{
              fontSize: 14,
              fontWeight: "500",
              color: "#0a0f1a",
              marginBottom: 4,
            }}
          >
            {ticket.subject}
          </Text>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <StatusBadge status={ticket.status} />
            <PriorityBadge priority={ticket.priority} />
            <Text style={{ fontSize: 12, color: "#9ca3af" }}>
              {formatRelativeTime(ticket.createdAt)}
            </Text>
          </View>
        </View>
        <ChevronRight size={20} color="#9ca3af" />
      </View>
    </Link>
  );
}

export default function DashboardScreen() {
  const user = useUser();

  // Fetch tickets for stats and recent list
  const {
    data: ticketsData,
    isLoading,
    refetch,
    isRefetching,
  } = useQuery({
    queryKey: ["tickets", { limit: 50 }],
    queryFn: () => getTickets({ limit: 50 }),
  });

  const tickets = ticketsData?.tickets || [];

  // Calculate stats
  const openCount = tickets.filter((t) => t.status === "OPEN").length;
  const inProgressCount = tickets.filter(
    (t) => t.status === "IN_PROGRESS"
  ).length;
  const resolvedToday = tickets.filter((t) => {
    if (!t.resolvedAt) return false;
    const resolved = new Date(t.resolvedAt);
    const today = new Date();
    return resolved.toDateString() === today.toDateString();
  }).length;
  const urgentCount = tickets.filter((t) => t.priority === "URGENT").length;

  // Get recent tickets (first 5)
  const recentTickets = tickets.slice(0, 5);

  return (
    <SafeAreaView edges={["bottom"]} style={{ flex: 1, backgroundColor: "#f9fafb" }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16 }}
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
        }
      >
        {/* Welcome Message */}
        <View style={{ marginBottom: 24 }}>
          <Text style={{ fontSize: 24, fontWeight: "700", color: "#0a0f1a" }}>
            Welcome back{user?.name ? `, ${user.name.split(" ")[0]}` : ""}!
          </Text>
          <Text style={{ fontSize: 14, color: "#6b7280", marginTop: 4 }}>
            Here&apos;s what&apos;s happening with your tickets
          </Text>
        </View>

        {/* Stats Grid */}
        {isLoading ? (
          <ActivityIndicator style={{ marginVertical: 40 }} />
        ) : (
          <>
            <View
              style={{
                flexDirection: "row",
                gap: 12,
                marginBottom: 12,
              }}
            >
              <StatCard
                title="Open"
                value={openCount}
                icon={Ticket}
                color="#3b82f6"
              />
              <StatCard
                title="In Progress"
                value={inProgressCount}
                icon={Clock}
                color="#f59e0b"
              />
            </View>
            <View
              style={{
                flexDirection: "row",
                gap: 12,
                marginBottom: 24,
              }}
            >
              <StatCard
                title="Resolved Today"
                value={resolvedToday}
                icon={CheckCircle}
                color="#22c55e"
              />
              <StatCard
                title="Urgent"
                value={urgentCount}
                icon={AlertTriangle}
                color="#ef4444"
              />
            </View>

            {/* Recent Tickets */}
            <Card>
              <CardHeader>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <CardTitle>Recent Tickets</CardTitle>
                  <Link href="/(authenticated)/tickets">
                    <Text style={{ fontSize: 14, color: "#3b82f6" }}>
                      View all
                    </Text>
                  </Link>
                </View>
              </CardHeader>
              <CardContent>
                {recentTickets.length === 0 ? (
                  <Text
                    style={{
                      textAlign: "center",
                      color: "#6b7280",
                      paddingVertical: 20,
                    }}
                  >
                    No tickets yet
                  </Text>
                ) : (
                  recentTickets.map((ticket) => (
                    <RecentTicketItem key={ticket.id} ticket={ticket} />
                  ))
                )}
              </CardContent>
            </Card>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
