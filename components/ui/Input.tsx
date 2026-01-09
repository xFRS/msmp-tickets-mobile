import {
  TextInput,
  View,
  Text,
  type TextInputProps,
  type ViewStyle,
} from "react-native";
import { forwardRef } from "react";

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = forwardRef<TextInput, InputProps>(
  (
    {
      label,
      error,
      containerStyle,
      leftIcon,
      rightIcon,
      style,
      ...props
    },
    ref
  ) => {
    return (
      <View style={containerStyle}>
        {label && (
          <Text
            style={{
              fontSize: 14,
              fontWeight: "500",
              color: "#0a0f1a",
              marginBottom: 6,
            }}
          >
            {label}
          </Text>
        )}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            borderWidth: 1,
            borderColor: error ? "#ef4444" : "#e5e7eb",
            borderRadius: 8,
            backgroundColor: "#ffffff",
          }}
        >
          {leftIcon && (
            <View style={{ paddingLeft: 12 }}>{leftIcon}</View>
          )}
          <TextInput
            ref={ref}
            placeholderTextColor="#9ca3af"
            style={[
              {
                flex: 1,
                height: 44,
                paddingHorizontal: 12,
                fontSize: 16,
                color: "#0a0f1a",
              },
              leftIcon ? { paddingLeft: 8 } : undefined,
              rightIcon ? { paddingRight: 8 } : undefined,
              style,
            ]}
            {...props}
          />
          {rightIcon && (
            <View style={{ paddingRight: 12 }}>{rightIcon}</View>
          )}
        </View>
        {error && (
          <Text
            style={{
              fontSize: 12,
              color: "#ef4444",
              marginTop: 4,
            }}
          >
            {error}
          </Text>
        )}
      </View>
    );
  }
);

Input.displayName = "Input";
