import {
  TextInput,
  View,
  Text,
  type TextInputProps,
  type ViewStyle,
} from "react-native";
import { forwardRef } from "react";

interface TextareaProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
  rows?: number;
}

export const Textarea = forwardRef<TextInput, TextareaProps>(
  ({ label, error, containerStyle, rows = 4, style, ...props }, ref) => {
    const minHeight = rows * 24;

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
            borderWidth: 1,
            borderColor: error ? "#ef4444" : "#e5e7eb",
            borderRadius: 8,
            backgroundColor: "#ffffff",
          }}
        >
          <TextInput
            ref={ref}
            multiline
            textAlignVertical="top"
            placeholderTextColor="#9ca3af"
            style={[
              {
                minHeight,
                paddingHorizontal: 12,
                paddingVertical: 12,
                fontSize: 16,
                color: "#0a0f1a",
              },
              style,
            ]}
            {...props}
          />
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

Textarea.displayName = "Textarea";
