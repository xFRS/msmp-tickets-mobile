import { Stack } from "expo-router";

export default function InboxesLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#ffffff",
        },
        headerTitleStyle: {
          color: "#0a0f1a",
          fontWeight: "600",
        },
        headerShadowVisible: true,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Inboxes",
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{
          title: "Edit Inbox",
        }}
      />
    </Stack>
  );
}
