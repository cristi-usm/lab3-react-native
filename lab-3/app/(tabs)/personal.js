import { useCallback, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  FlatList,
} from "react-native";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useFocusEffect, useRouter } from "expo-router";
import { getAllRecipes, initDatabase } from "../../db";

export default function PersonalRecipesScreen() {
  const router = useRouter();
  const [recipes, setRecipes] = useState([]);

  useFocusEffect(
    useCallback(() => {
      loadRecipes();
    }, [])
  );

  async function loadRecipes() {
    try {
      await initDatabase();
      const personalRecipes = await getAllRecipes();
      setRecipes(personalRecipes);
    } catch (error) {
      console.log("Error loading personal recipes:", error);
    }
  }

  return (
    <View style={styles.container}>
      {recipes.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Image
            source={require("../../assets/images/no-recipe.png")}
            style={styles.emptyImage}
          />

          <Text style={styles.emptyTitle}>No recipes yet</Text>

          <Text style={styles.emptySubtitle}>
            Tap the + button to add your first recipe
          </Text>
        </View>
      ) : (
        <FlatList
          data={recipes}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <Pressable
              style={styles.card}
              onPress={() => router.push(`/personal/${item.id}`)}
            >
              {item.image ? (
                <Image source={{ uri: item.image }} style={styles.cardImage} />
              ) : (
                <View style={styles.cardImagePlaceholder}>
                  <FontAwesome name="image" size={34} color="#fff" />
                </View>
              )}

              <View style={styles.overlay}>
                <Text style={styles.recipeTitle}>{item.name}</Text>

                <View style={styles.metaRow}>
                  <Text style={styles.recipeMeta}>{item.category}</Text>

                  <View style={styles.locationRow}>
                    <FontAwesome name="map-marker" size={14} color="white" />
                    <Text style={styles.recipeMeta}>{item.cuisine}</Text>
                  </View>
                </View>
              </View>
            </Pressable>
          )}
        />
      )}

      <Pressable
        style={styles.floatingButton}
        onPress={() => router.push("/add-recipe")}
      >
        <FontAwesome name="plus" size={24} color="white" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },

  emptyImage: {
    width: 180,
    height: 180,
    marginBottom: 24,
    opacity: 0.9,
  },

  emptyTitle: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 10,
  },

  emptySubtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    lineHeight: 24,
  },

  listContent: {
    padding: 16,
    paddingBottom: 110,
  },

  card: {
    height: 190,
    borderRadius: 18,
    marginBottom: 16,
    overflow: "hidden",
    backgroundColor: "#000",
    elevation: 4,
  },

  cardImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },

  cardImagePlaceholder: {
    width: "100%",
    height: "100%",
    position: "absolute",
    backgroundColor: "#333",
    justifyContent: "center",
    alignItems: "center",
  },

  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 16,
    backgroundColor: "rgba(0, 0, 0, 0.45)",
  },

  recipeTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 6,
  },

  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  recipeMeta: {
    fontSize: 15,
    color: "#f2f2f2",
    fontWeight: "600",
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  floatingButton: {
    position: "absolute",
    right: 24,
    bottom: 32,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
  },
});