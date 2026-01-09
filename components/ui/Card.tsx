import { View, Text, type ViewProps, type TextProps } from "react-native";

interface CardProps extends ViewProps {
  children: React.ReactNode;
}

export function Card({ children, style, ...props }: CardProps) {
  return (
    <View
      style={[
        {
          backgroundColor: "#ffffff",
          borderRadius: 12,
          borderWidth: 1,
          borderColor: "#e5e7eb",
          overflow: "hidden",
        },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}

export function CardHeader({ children, style, ...props }: CardProps) {
  return (
    <View
      style={[
        {
          padding: 16,
          paddingBottom: 8,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}

interface CardTitleProps extends TextProps {
  children: React.ReactNode;
}

export function CardTitle({ children, style, ...props }: CardTitleProps) {
  return (
    <Text
      style={[
        {
          fontSize: 18,
          fontWeight: "600",
          color: "#0a0f1a",
        },
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
}

export function CardDescription({
  children,
  style,
  ...props
}: CardTitleProps) {
  return (
    <Text
      style={[
        {
          fontSize: 14,
          color: "#6b7280",
          marginTop: 4,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
}

export function CardContent({ children, style, ...props }: CardProps) {
  return (
    <View
      style={[
        {
          padding: 16,
          paddingTop: 8,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}

export function CardFooter({ children, style, ...props }: CardProps) {
  return (
    <View
      style={[
        {
          padding: 16,
          paddingTop: 8,
          flexDirection: "row",
          alignItems: "center",
        },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}
