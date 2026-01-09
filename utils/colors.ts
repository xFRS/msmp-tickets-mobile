import type { TicketStatus, TicketPriority } from "@/types";

// Theme colors matching web app
export const colors = {
  background: "#ffffff",
  foreground: "#0a0f1a",
  card: "#ffffff",
  cardForeground: "#0a0f1a",
  primary: "#1a1f2e",
  primaryForeground: "#f1f5f9",
  secondary: "#f1f5f9",
  secondaryForeground: "#1a1f2e",
  muted: "#f1f5f9",
  mutedForeground: "#6b7280",
  accent: "#f1f5f9",
  accentForeground: "#1a1f2e",
  destructive: "#ef4444",
  destructiveForeground: "#f1f5f9",
  border: "#e5e7eb",
  input: "#e5e7eb",
  ring: "#0a0f1a",
} as const;

// Status colors
export const statusColors: Record<
  TicketStatus,
  { bg: string; text: string; label: string }
> = {
  OPEN: { bg: "#dbeafe", text: "#1e40af", label: "Open" },
  IN_PROGRESS: { bg: "#fef3c7", text: "#92400e", label: "In Progress" },
  WAITING: { bg: "#f3e8ff", text: "#7c3aed", label: "Waiting" },
  RESOLVED: { bg: "#dcfce7", text: "#166534", label: "Resolved" },
  CLOSED: { bg: "#f3f4f6", text: "#374151", label: "Closed" },
};

// Priority colors
export const priorityColors: Record<
  TicketPriority,
  { bg: string; text: string; label: string }
> = {
  LOW: { bg: "#f3f4f6", text: "#374151", label: "Low" },
  MEDIUM: { bg: "#dbeafe", text: "#1e40af", label: "Medium" },
  HIGH: { bg: "#fed7aa", text: "#c2410c", label: "High" },
  URGENT: { bg: "#fee2e2", text: "#991b1b", label: "Urgent" },
};

// Get status style for React Native
export function getStatusStyle(status: TicketStatus) {
  const color = statusColors[status];
  return {
    backgroundColor: color.bg,
    color: color.text,
  };
}

// Get priority style for React Native
export function getPriorityStyle(priority: TicketPriority) {
  const color = priorityColors[priority];
  return {
    backgroundColor: color.bg,
    color: color.text,
  };
}
