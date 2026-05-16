import { Stack } from "expo-router";

export default function RootLayoutNav() {
    return (
        <Stack
            screenOptions={{
                headerStyle: {
                    backgroundColor: "#fff",
                },
                headerTintColor: "#000",
                headerTitleStyle: {
                    fontWeight: "bold",
                },
            }}
        >
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

            <Stack.Screen
                name="recipe/[id]"
                options={{
                    title: "Recipe Details",
                    headerTitle: "Recipe Details",
                }}
            />

            <Stack.Screen
                name="add-recipe"
                options={{
                    title: "Add Recipe",
                    headerTitle: "Add Recipe",
                }}
            />

            <Stack.Screen
                name="personal/[id]"
                options={{
                    title: "Recipe Details",
                    headerTitle: "Recipe Details",
                }}
            />

            <Stack.Screen
                name="edit-recipe/[id]"
                options={{
                    title: "Edit Recipe",
                    headerTitle: "Edit Recipe",
                }}
            />
        </Stack>
    );
}