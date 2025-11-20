import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen
        name="recipe/[id]"
        options={{ headerShown: true, title: "Recipe" }}
      />
      <Stack.Screen
        name="personal/[id]"
        options={{ headerShown: true, title: "My Recipe" }}
      />
      <Stack.Screen
        name="add"
        options={{ headerShown: true, title: "Add Recipe" }}
      />
    </Stack>
  );
}
