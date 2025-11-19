import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayoutNav() {
  return (
    <>
      <StatusBar style="light"></StatusBar>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: "#55717bff",
          },
          headerTintColor: "#fff",
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

        <Stack.Screen
          name="personal/add"
          options={{ title: "Adaugă rețetă" }}
        />
        <Stack.Screen
          name="personal/[id]"
          options={{ title: "Rețetă personală", headerStyle: { height: 50,  backgroundColor: '#324053ff'} }}
        />

        <Stack.Screen
          name="recipe/[id]"
          options={{ title: "Detalii rețetă" }}
        />
      </Stack>
    </>
  );
}
