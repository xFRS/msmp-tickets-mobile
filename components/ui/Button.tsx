import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  type TouchableOpacityProps,
  type ViewStyle,
  type TextStyle,
} from "react-native";

type ButtonVariant =
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost";
type ButtonSize = "default" | "sm" | "lg" | "icon";

interface ButtonProps extends TouchableOpacityProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  children: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, ViewStyle> = {
  default: {
    backgroundColor: "#1a1f2e",
  },
  destructive: {
    backgroundColor: "#ef4444",
  },
  outline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  secondary: {
    backgroundColor: "#f1f5f9",
  },
  ghost: {
    backgroundColor: "transparent",
  },
};

const variantTextStyles: Record<ButtonVariant, TextStyle> = {
  default: {
    color: "#f1f5f9",
  },
  destructive: {
    color: "#f1f5f9",
  },
  outline: {
    color: "#1a1f2e",
  },
  secondary: {
    color: "#1a1f2e",
  },
  ghost: {
    color: "#1a1f2e",
  },
};

const sizeStyles: Record<ButtonSize, ViewStyle> = {
  default: {
    height: 40,
    paddingHorizontal: 16,
  },
  sm: {
    height: 36,
    paddingHorizontal: 12,
  },
  lg: {
    height: 44,
    paddingHorizontal: 24,
  },
  icon: {
    height: 40,
    width: 40,
  },
};

const sizeTextStyles: Record<ButtonSize, TextStyle> = {
  default: {
    fontSize: 14,
  },
  sm: {
    fontSize: 12,
  },
  lg: {
    fontSize: 16,
  },
  icon: {
    fontSize: 14,
  },
};

export function Button({
  variant = "default",
  size = "default",
  isLoading = false,
  disabled,
  children,
  style,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || isLoading;

  return (
    <TouchableOpacity
      disabled={isDisabled}
      activeOpacity={0.7}
      style={[
        {
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 8,
          opacity: isDisabled ? 0.5 : 1,
        },
        variantStyles[variant],
        sizeStyles[size],
        style as ViewStyle,
      ]}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator
          size="small"
          color={variantTextStyles[variant].color}
        />
      ) : typeof children === "string" ? (
        <Text
          style={[
            {
              fontWeight: "500",
            },
            variantTextStyles[variant],
            sizeTextStyles[size],
          ]}
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </TouchableOpacity>
  );
}
