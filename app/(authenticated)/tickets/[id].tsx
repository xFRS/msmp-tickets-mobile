import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useLocalSearchParams, Stack } from "expo-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import {
  MessageSquare,
  Send,
  Lock,
  ChevronDown,
  User,
  Calendar,
  Paperclip,
} from "lucide-react-native";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Button,
  Textarea,
  Avatar,
  StatusBadge,
  PriorityBadge,
  InboxBadge,
  Badge,
} from "@/components/ui";
import { getTicket, updateTicket, addComment } from "@/services/api";
import { formatDate, formatRelativeTime } from "@/utils/formatters";
import { STATUS_OPTIONS, PRIORITY_OPTIONS } from "@/utils/constants";
import type { TicketStatus, TicketPriority, TicketComment } from "@/types";

// Comment item component
function CommentItem({ comment }: { comment: TicketComment }) {
  return (
    <View
      style={{
        padding: 12,
        borderRadius: 8,
        backgroundColor: comment.isInternal ? "#fef3c7" : "#f3f4f6",
        marginBottom: 12,
        borderWidth: comment.isInternal ? 1 : 0,
        borderColor: "#fcd34d",
      }}
    >
      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 8,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <Avatar size="sm" src={comment.user?.image} name={comment.user?.name} />
          <Text style={{ fontSize: 13, fontWeight: "500", color: "#0a0f1a" }}>
            {comment.user?.name || "Unknown"}
          </Text>
          {comment.isInternal && (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                backgroundColor: "#fcd34d",
                paddingHorizontal: 6,
                paddingVertical: 2,
                borderRadius: 4,
              }}
            >
              <Lock size={10} color="#92400e" />
              <Text
                style={{
                  fontSize: 10,
                  color: "#92400e",
                  marginLeft: 2,
                  fontWeight: "500",
                }}
              >
                Internal
              </Text>
            </View>
          )}
        </View>
        <Text style={{ fontSize: 11, color: "#9ca3af" }}>
          {formatRelativeTime(comment.createdAt)}
        </Text>
      </View>

      {/* Content */}
      <Text style={{ fontSize: 14, color: "#374151", lineHeight: 20 }}>
        {comment.content}
      </Text>

      {/* Attachments */}
      {comment.attachments && comment.attachments.length > 0 && (
        <View style={{ marginTop: 8 }}>
          {comment.attachments.map((attachment) => (
            <View
              key={attachment.id}
              style={{
                flexDirection: "row",
                alignItems: "center",
                padding: 8,
                backgroundColor: "#ffffff",
                borderRadius: 6,
                marginTop: 4,
              }}
            >
              <Paperclip size={14} color="#6b7280" />
              <Text
                style={{ fontSize: 12, color: "#3b82f6", marginLeft: 6 }}
                numberOfLines={1}
              >
                {attachment.filename}
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

// Picker modal for status/priority
function PickerSection({
  label,
  value,
  options,
  onSelect,
}: {
  label: string;
  value: string;
  options: readonly { value: string; label: string }[];
  onSelect: (value: string) => void;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const selectedOption = options.find((o) => o.value === value);

  return (
    <View style={{ marginBottom: 16 }}>
      <Text
        style={{
          fontSize: 12,
          fontWeight: "500",
          color: "#6b7280",
          marginBottom: 6,
        }}
      >
        {label}
      </Text>
      <TouchableOpacity
        onPress={() => setIsExpanded(!isExpanded)}
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          padding: 12,
          backgroundColor: "#f9fafb",
          borderRadius: 8,
          borderWidth: 1,
          borderColor: "#e5e7eb",
        }}
      >
        <Text style={{ fontSize: 14, color: "#0a0f1a" }}>
          {selectedOption?.label || value}
        </Text>
        <ChevronDown size={18} color="#6b7280" />
      </TouchableOpacity>

      {isExpanded && (
        <View
          style={{
            marginTop: 4,
            backgroundColor: "#ffffff",
            borderRadius: 8,
            borderWidth: 1,
            borderColor: "#e5e7eb",
            overflow: "hidden",
          }}
        >
          {options.map((option) => (
            <TouchableOpacity
              key={option.value}
              onPress={() => {
                onSelect(option.value);
                setIsExpanded(false);
              }}
              style={{
                padding: 12,
                backgroundColor:
                  option.value === value ? "#f3f4f6" : "#ffffff",
                borderBottomWidth: 1,
                borderBottomColor: "#f3f4f6",
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  color: option.value === value ? "#1a1f2e" : "#6b7280",
                  fontWeight: option.value === value ? "500" : "400",
                }}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

export default function TicketDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const queryClient = useQueryClient();

  const [newComment, setNewComment] = useState("");
  const [isInternal, setIsInternal] = useState(false);

  // Fetch ticket details
  const {
    data: ticket,
    isLoading,
    refetch,
    isRefetching,
  } = useQuery({
    queryKey: ["ticket", id],
    queryFn: () => getTicket(id!),
    enabled: !!id,
  });

  // Update ticket mutation
  const updateMutation = useMutation({
    mutationFn: (data: { status?: TicketStatus; priority?: TicketPriority }) =>
      updateTicket(id!, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ticket", id] });
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
      Toast.show({
        type: "success",
        text1: "Ticket updated",
      });
    },
    onError: () => {
      Toast.show({
        type: "error",
        text1: "Failed to update ticket",
      });
    },
  });

  // Add comment mutation
  const commentMutation = useMutation({
    mutationFn: () =>
      addComment(id!, {
        content: newComment,
        isInternal,
      }),
    onSuccess: () => {
      setNewComment("");
      queryClient.invalidateQueries({ queryKey: ["ticket", id] });
      Toast.show({
        type: "success",
        text1: "Comment added",
      });
    },
    onError: () => {
      Toast.show({
        type: "error",
        text1: "Failed to add comment",
      });
    },
  });

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    commentMutation.mutate();
  };

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#1a1f2e" />
      </View>
    );
  }

  if (!ticket) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ fontSize: 16, color: "#6b7280" }}>Ticket not found</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: `#${ticket.ticketNumber}`,
        }}
      />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={100}
      >
        <SafeAreaView edges={["bottom"]} style={{ flex: 1, backgroundColor: "#f9fafb" }}>
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ padding: 16 }}
            refreshControl={
              <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
            }
          >
            {/* Header */}
            <View style={{ marginBottom: 16 }}>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 8,
                }}
              >
                <InboxBadge
                  name={ticket.inbox.name}
                  color={ticket.inbox.color}
                />
                <StatusBadge status={ticket.status} />
                <PriorityBadge priority={ticket.priority} />
              </View>
              <Text
                style={{
                  fontSize: 20,
                  fontWeight: "600",
                  color: "#0a0f1a",
                  lineHeight: 28,
                }}
              >
                {ticket.subject}
              </Text>
            </View>

            {/* Description */}
            <Card style={{ marginBottom: 16 }}>
              <CardHeader>
                <CardTitle>Description</CardTitle>
              </CardHeader>
              <CardContent>
                <Text style={{ fontSize: 14, color: "#374151", lineHeight: 22 }}>
                  {ticket.description || "No description provided."}
                </Text>
              </CardContent>
            </Card>

            {/* Details */}
            <Card style={{ marginBottom: 16 }}>
              <CardHeader>
                <CardTitle>Details</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Requester */}
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginBottom: 16,
                  }}
                >
                  <User size={16} color="#6b7280" />
                  <View style={{ marginLeft: 12 }}>
                    <Text
                      style={{ fontSize: 12, color: "#6b7280", marginBottom: 2 }}
                    >
                      Requester
                    </Text>
                    <Text style={{ fontSize: 14, color: "#0a0f1a" }}>
                      {ticket.requesterName || ticket.requesterEmail}
                    </Text>
                  </View>
                </View>

                {/* Created */}
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginBottom: 16,
                  }}
                >
                  <Calendar size={16} color="#6b7280" />
                  <View style={{ marginLeft: 12 }}>
                    <Text
                      style={{ fontSize: 12, color: "#6b7280", marginBottom: 2 }}
                    >
                      Created
                    </Text>
                    <Text style={{ fontSize: 14, color: "#0a0f1a" }}>
                      {formatDate(ticket.createdAt)}
                    </Text>
                  </View>
                </View>

                {/* Status picker */}
                <PickerSection
                  label="Status"
                  value={ticket.status}
                  options={STATUS_OPTIONS}
                  onSelect={(value) =>
                    updateMutation.mutate({ status: value as TicketStatus })
                  }
                />

                {/* Priority picker */}
                <PickerSection
                  label="Priority"
                  value={ticket.priority}
                  options={PRIORITY_OPTIONS}
                  onSelect={(value) =>
                    updateMutation.mutate({ priority: value as TicketPriority })
                  }
                />
              </CardContent>
            </Card>

            {/* Comments */}
            <Card style={{ marginBottom: 16 }}>
              <CardHeader>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <MessageSquare size={18} color="#0a0f1a" />
                  <CardTitle style={{ marginLeft: 8 }}>
                    Comments ({ticket.comments?.length || 0})
                  </CardTitle>
                </View>
              </CardHeader>
              <CardContent>
                {/* Comment list */}
                {ticket.comments && ticket.comments.length > 0 ? (
                  ticket.comments.map((comment) => (
                    <CommentItem key={comment.id} comment={comment} />
                  ))
                ) : (
                  <Text
                    style={{
                      textAlign: "center",
                      color: "#6b7280",
                      paddingVertical: 16,
                    }}
                  >
                    No comments yet
                  </Text>
                )}

                {/* Add comment */}
                <View style={{ marginTop: 8 }}>
                  <Textarea
                    placeholder="Add a comment..."
                    value={newComment}
                    onChangeText={setNewComment}
                    rows={3}
                  />

                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginTop: 12,
                    }}
                  >
                    <TouchableOpacity
                      onPress={() => setIsInternal(!isInternal)}
                      style={{ flexDirection: "row", alignItems: "center" }}
                    >
                      <View
                        style={{
                          width: 20,
                          height: 20,
                          borderRadius: 4,
                          borderWidth: 2,
                          borderColor: isInternal ? "#1a1f2e" : "#d1d5db",
                          backgroundColor: isInternal ? "#1a1f2e" : "transparent",
                          alignItems: "center",
                          justifyContent: "center",
                          marginRight: 8,
                        }}
                      >
                        {isInternal && (
                          <Text style={{ color: "#ffffff", fontSize: 12 }}>
                            ✓
                          </Text>
                        )}
                      </View>
                      <Lock size={14} color="#6b7280" />
                      <Text
                        style={{ fontSize: 13, color: "#6b7280", marginLeft: 4 }}
                      >
                        Internal note
                      </Text>
                    </TouchableOpacity>

                    <Button
                      size="sm"
                      onPress={handleAddComment}
                      disabled={!newComment.trim() || commentMutation.isPending}
                      isLoading={commentMutation.isPending}
                    >
                      <View style={{ flexDirection: "row", alignItems: "center" }}>
                        <Send size={14} color="#f1f5f9" />
                        <Text
                          style={{
                            color: "#f1f5f9",
                            marginLeft: 6,
                            fontWeight: "500",
                          }}
                        >
                          Send
                        </Text>
                      </View>
                    </Button>
                  </View>
                </View>
              </CardContent>
            </Card>
          </ScrollView>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </>
  );
}
