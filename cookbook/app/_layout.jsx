import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Explore Rețete' }} />
      <Stack.Screen name="meal/[id]" options={{ title: 'Detalii rețetă' }} />
      <Stack.Screen name="local/index" options={{ title: 'Rețete salvate' }} />
      <Stack.Screen name="local/add" options={{ title: 'Adaugă rețetă' }} />
      <Stack.Screen name="local/[id]" options={{ title: 'Rețetă salvată' }} />
    </Stack>
  );
}
