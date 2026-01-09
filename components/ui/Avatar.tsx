import { View, Text, Image, type ViewStyle } from "react-native";
import { getInitials } from "@/utils/formatters";

interface AvatarProps {
  src?: string | null;
  name?: string | null;
  size?: "sm" | "default" | "lg";
  style?: ViewStyle;
}

const sizeStyles: Record<string, { container: ViewStyle; text: number }> = {
  sm: {
    container: { width: 24, height: 24 },
    text: 10,
  },
  default: {
    container: { width: 32, height: 32 },
    text: 12,
  },
  lg: {
    container: { width: 48, height: 48 },
    text: 18,
  },
};

export function Avatar({ src, name, size = "default", style }: AvatarProps) {
  const sizeStyle = sizeStyles[size];
  const initials = getInitials(name);

  return (
    <View
      style={[
        {
          borderRadius: 9999,
          backgroundColor: "#f1f5f9",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        },
        sizeStyle.container,
        style,
      ]}
    >
      {src ? (
        <Image
          source={{ uri: src }}
          style={{
            width: "100%",
            height: "100%",
          }}
        />
      ) : (
        <Text
          style={{
            fontSize: sizeStyle.text,
            fontWeight: "600",
            color: "#6b7280",
          }}
        >
          {initials}
        </Text>
      )}
    </View>
  );
}
