import { Stack } from "expo-router";

export default function MyRecipesLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#ff914d" },
        headerTintColor: "#fff",
      }}
    >
      <Stack.Screen name="index" options={{ title: "My Recipes" }} />
      <Stack.Screen name="add" options={{ title: "Add Recipe" }} />
      <Stack.Screen name="[id]" options={{ title: "Recipe Details" }} />
    </Stack>
  );
}
