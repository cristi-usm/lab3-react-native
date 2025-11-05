import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Image,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";
import {
  databaseService,
  LocalRecipe,
} from "../../src/database/DatabaseService";

export default function MyRecipes() {
  const [recipes, setRecipes] = useState<LocalRecipe[]>([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    loadSavedRecipes();
  }, []);

  // Refresh recipes when tab is focused
  useFocusEffect(
    React.useCallback(() => {
      loadSavedRecipes();
    }, [])
  );

  const loadSavedRecipes = async () => {
    setLoading(true);
    try {
      const savedRecipes = await databaseService.getAllRecipes();
      setRecipes(savedRecipes);
    } catch (error) {
      Alert.alert("Error", "Failed to load saved recipes");
    } finally {
      setLoading(false);
    }
  };

  const deleteRecipe = async (id: number) => {
    Alert.alert(
      "Delete Recipe",
      "Are you sure you want to delete this recipe?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await databaseService.deleteRecipe(id);
              loadSavedRecipes();
            } catch (error) {
              Alert.alert("Error", "Failed to delete recipe");
            }
          },
        },
      ]
    );
  };

  const renderRecipe = ({ item }: { item: LocalRecipe }) => (
    <Pressable
      style={styles.recipeCard}
      onPress={() => router.push(`/recipe/${item.id}?source=local`)}
    >
      {item.image && (
        <Image
          source={{ uri: item.image }}
          style={styles.recipeImage}
          onError={() => console.log("Failed to load image")}
        />
      )}
      <View style={styles.recipeInfo}>
        <Text style={styles.recipeTitle}>{item.name}</Text>
        <Text style={styles.recipeDate}>
          Created: {new Date(item.createdAt).toLocaleDateString()}
        </Text>
        <Text style={styles.recipePreview} numberOfLines={2}>
          {item.instructions}
        </Text>
      </View>
      {item.id && (
        <Pressable
          style={styles.deleteButton}
          onPress={() => deleteRecipe(item.id!)}
        >
          <Text style={styles.deleteButtonText}>🗑️</Text>
        </Pressable>
      )}
    </Pressable>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>📝</Text>
      <Text style={styles.emptyTitle}>No recipes yet</Text>
      <Text style={styles.emptyText}>
        Start adding your own recipes by tapping the "Add Recipe" tab!
      </Text>
      <Pressable
        style={styles.addButton}
        onPress={() => router.push("/add-recipe")}
      >
        <Text style={styles.addButtonText}>Add Your First Recipe</Text>
      </Pressable>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Recipes</Text>
        <Text style={styles.subtitle}>
          {recipes.length} recipe{recipes.length !== 1 ? "s" : ""} saved
        </Text>
      </View>

      {recipes.length === 0 ? (
        renderEmptyState()
      ) : (
        <FlatList
          data={recipes}
          renderItem={renderRecipe}
          keyExtractor={(item) =>
            item.id?.toString() || Math.random().toString()
          }
          contentContainerStyle={styles.recipesList}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    backgroundColor: "#fff",
    padding: 20,
    paddingTop: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginTop: 4,
  },
  recipesList: {
    padding: 16,
  },
  recipeCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom: 16,
    flexDirection: "row",
  },
  recipeImage: {
    width: 100,
    height: 100,
    backgroundColor: "#f0f0f0",
  },
  recipeInfo: {
    flex: 1,
    padding: 16,
  },
  recipeTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  recipeDate: {
    fontSize: 12,
    color: "#999",
    marginBottom: 8,
  },
  recipePreview: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  deleteButton: {
    padding: 12,
    justifyContent: "center",
    alignItems: "center",
    width: 48,
  },
  deleteButtonText: {
    fontSize: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
    textAlign: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 24,
  },
  addButton: {
    backgroundColor: "#ff6347",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
