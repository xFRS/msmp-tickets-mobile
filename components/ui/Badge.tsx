import { View, Text, type ViewStyle, type TextStyle } from "react-native";
import type { TicketStatus, TicketPriority } from "@/types";
import { statusColors, priorityColors } from "@/utils/colors";

type BadgeVariant = "default" | "secondary" | "destructive" | "outline";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const variantStyles: Record<BadgeVariant, ViewStyle> = {
  default: {
    backgroundColor: "#1a1f2e",
  },
  secondary: {
    backgroundColor: "#f1f5f9",
  },
  destructive: {
    backgroundColor: "#fee2e2",
  },
  outline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
};

const variantTextStyles: Record<BadgeVariant, TextStyle> = {
  default: {
    color: "#f1f5f9",
  },
  secondary: {
    color: "#1a1f2e",
  },
  destructive: {
    color: "#991b1b",
  },
  outline: {
    color: "#1a1f2e",
  },
};

export function Badge({
  children,
  variant = "default",
  style,
  textStyle,
}: BadgeProps) {
  return (
    <View
      style={[
        {
          paddingHorizontal: 8,
          paddingVertical: 2,
          borderRadius: 9999,
          alignSelf: "flex-start",
        },
        variantStyles[variant],
        style,
      ]}
    >
      <Text
        style={[
          {
            fontSize: 12,
            fontWeight: "500",
          },
          variantTextStyles[variant],
          textStyle,
        ]}
      >
        {children}
      </Text>
    </View>
  );
}

// Status badge with predefined colors
interface StatusBadgeProps {
  status: TicketStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const colors = statusColors[status];

  return (
    <Badge
      style={{ backgroundColor: colors.bg }}
      textStyle={{ color: colors.text }}
    >
      {colors.label}
    </Badge>
  );
}

// Priority badge with predefined colors
interface PriorityBadgeProps {
  priority: TicketPriority;
}

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const colors = priorityColors[priority];

  return (
    <Badge
      style={{ backgroundColor: colors.bg }}
      textStyle={{ color: colors.text }}
    >
      {colors.label}
    </Badge>
  );
}

// Inbox badge with custom color
interface InboxBadgeProps {
  name: string;
  color?: string | null;
}

export function InboxBadge({ name, color }: InboxBadgeProps) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 9999,
        backgroundColor: "#f1f5f9",
      }}
    >
      {color && (
        <View
          style={{
            width: 8,
            height: 8,
            borderRadius: 4,
            backgroundColor: color,
            marginRight: 6,
          }}
        />
      )}
      <Text
        style={{
          fontSize: 12,
          fontWeight: "500",
          color: "#1a1f2e",
        }}
      >
        {name}
      </Text>
    </View>
  );
}
