import { Stack } from "expo-router";
import { useEffect } from "react";
import { initDatabase } from "../db";

export default function RootLayoutNav() {
  useEffect(() => { initDatabase(); }, []);

  return (
    <Stack screenOptions={{
      headerStyle: { backgroundColor: '#fff' },
      headerTintColor: '#1a1a1a',
      headerTitleStyle: { fontWeight: '700' },
      headerBackTitle: '',
      headerBackTitleVisible: false,
      headerBackButtonDisplayMode: 'minimal',
    }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="recipe/[id]" options={{ title: 'Reteta' }} />
      <Stack.Screen name="personal/[id]" options={{ title: 'Reteta mea' }} />
      <Stack.Screen name="personal/new" options={{ title: 'Adauga reteta' }} />
    </Stack>
  );
}
