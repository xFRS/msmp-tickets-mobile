import { useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from "react-native";
import { useQuery } from "@tanstack/react-query";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link } from "expo-router";
import { Search, Filter, ChevronRight } from "lucide-react-native";
import {
  Input,
  StatusBadge,
  PriorityBadge,
  InboxBadge,
  Avatar,
} from "@/components/ui";
import { getTickets } from "@/services/api";
import { formatDateShort } from "@/utils/formatters";
import type { Ticket, TicketStatus } from "@/types";

// Filter options
const STATUS_FILTERS: { value: TicketStatus | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "OPEN", label: "Open" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "WAITING", label: "Waiting" },
  { value: "RESOLVED", label: "Resolved" },
  { value: "CLOSED", label: "Closed" },
];

// Ticket list item component
function TicketListItem({ ticket }: { ticket: Ticket }) {
  return (
    <Link href={`/(authenticated)/tickets/${ticket.id}`} asChild>
      <TouchableOpacity
        style={{
          backgroundColor: "#ffffff",
          padding: 16,
          borderBottomWidth: 1,
          borderBottomColor: "#f3f4f6",
        }}
        activeOpacity={0.7}
      >
        <View style={{ flexDirection: "row", alignItems: "flex-start" }}>
          <View style={{ flex: 1 }}>
            {/* Header row */}
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 8,
                marginBottom: 6,
              }}
            >
              <Text style={{ fontSize: 12, color: "#6b7280", fontWeight: "500" }}>
                #{ticket.ticketNumber}
              </Text>
              <InboxBadge name={ticket.inbox.name} color={ticket.inbox.color} />
            </View>

            {/* Subject */}
            <Text
              numberOfLines={2}
              style={{
                fontSize: 15,
                fontWeight: "500",
                color: "#0a0f1a",
                marginBottom: 8,
                lineHeight: 20,
              }}
            >
              {ticket.subject}
            </Text>

            {/* Status, Priority, Date row */}
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 8,
                flexWrap: "wrap",
              }}
            >
              <StatusBadge status={ticket.status} />
              <PriorityBadge priority={ticket.priority} />
              <Text style={{ fontSize: 12, color: "#9ca3af" }}>
                {formatDateShort(ticket.createdAt)}
              </Text>
            </View>

            {/* Requester */}
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginTop: 8,
              }}
            >
              <Avatar size="sm" name={ticket.requesterName} />
              <Text
                style={{
                  fontSize: 12,
                  color: "#6b7280",
                  marginLeft: 6,
                }}
                numberOfLines={1}
              >
                {ticket.requesterName || ticket.requesterEmail}
              </Text>
            </View>
          </View>
          <ChevronRight size={20} color="#9ca3af" style={{ marginTop: 4 }} />
        </View>
      </TouchableOpacity>
    </Link>
  );
}

// Filter chip component
function FilterChip({
  label,
  isActive,
  onPress,
}: {
  label: string;
  isActive: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: isActive ? "#1a1f2e" : "#f3f4f6",
        marginRight: 8,
      }}
    >
      <Text
        style={{
          fontSize: 13,
          fontWeight: "500",
          color: isActive ? "#ffffff" : "#6b7280",
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

export default function TicketListScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<TicketStatus | "all">("all");

  // Fetch tickets
  const {
    data: ticketsData,
    isLoading,
    refetch,
    isRefetching,
  } = useQuery({
    queryKey: ["tickets", { status: statusFilter, search: searchQuery }],
    queryFn: () =>
      getTickets({
        status: statusFilter === "all" ? undefined : statusFilter,
        search: searchQuery || undefined,
      }),
  });

  const tickets = ticketsData?.tickets || [];

  // Filter locally if API doesn't support search
  const filteredTickets = searchQuery
    ? tickets.filter(
        (t) =>
          t.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.ticketNumber.toString().includes(searchQuery) ||
          t.requesterEmail.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : tickets;

  const renderItem = useCallback(
    ({ item }: { item: Ticket }) => <TicketListItem ticket={item} />,
    []
  );

  const keyExtractor = useCallback((item: Ticket) => item.id, []);

  return (
    <SafeAreaView edges={["bottom"]} style={{ flex: 1, backgroundColor: "#f9fafb" }}>
      {/* Search */}
      <View style={{ padding: 16, paddingBottom: 8, backgroundColor: "#ffffff" }}>
        <Input
          placeholder="Search tickets..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          leftIcon={<Search size={18} color="#9ca3af" />}
        />
      </View>

      {/* Status filters */}
      <View style={{ backgroundColor: "#ffffff", paddingBottom: 12 }}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={STATUS_FILTERS}
          keyExtractor={(item) => item.value}
          contentContainerStyle={{ paddingHorizontal: 16 }}
          renderItem={({ item }) => (
            <FilterChip
              label={item.label}
              isActive={statusFilter === item.value}
              onPress={() => setStatusFilter(item.value)}
            />
          )}
        />
      </View>

      {/* Ticket list */}
      {isLoading ? (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" color="#1a1f2e" />
        </View>
      ) : (
        <FlatList
          data={filteredTickets}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          refreshControl={
            <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
          }
          contentContainerStyle={
            filteredTickets.length === 0 ? { flex: 1 } : undefined
          }
          ListEmptyComponent={
            <View
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                padding: 40,
              }}
            >
              <Text style={{ fontSize: 16, color: "#6b7280", textAlign: "center" }}>
                No tickets found
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: "#9ca3af",
                  textAlign: "center",
                  marginTop: 4,
                }}
              >
                Try adjusting your filters or search
              </Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}
