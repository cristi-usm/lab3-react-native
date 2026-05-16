import { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  Pressable,
  Alert,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { deleteRecipe, getRecipeById, initDatabase } from "../../db";

export default function PersonalRecipeDetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRecipe();
  }, [id]);

  async function loadRecipe() {
    try {
      await initDatabase();
      const foundRecipe = await getRecipeById(id);
      setRecipe(foundRecipe || null);
    } catch (error) {
      console.log("Error loading recipe:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteRecipe() {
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
              await deleteRecipe(id);
              router.replace("/personal");
            } catch (error) {
              console.log("Error deleting recipe:", error);
              Alert.alert("Error", "Could not delete recipe.");
            }
          },
        },
      ]
    );
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  if (!recipe) {
    return (
      <View style={styles.center}>
        <Text>Recipe not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {recipe.image ? (
        <Image source={{ uri: recipe.image }} style={styles.image} />
      ) : (
        <View style={styles.imagePlaceholder}>
          <FontAwesome name="image" size={40} color="#fff" />
        </View>
      )}

      <Text style={styles.title}>{recipe.name}</Text>

      <View style={styles.categoryRow}>
        <Text style={styles.category}>{recipe.category}</Text>

        <View style={styles.locationContainer}>
          <FontAwesome name="map-marker" size={16} color="#555" />
          <Text style={styles.locationText}>{recipe.cuisine}</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Ingredients</Text>

      {recipe.ingredients.map((item, index) => (
        <View key={index} style={styles.ingredientItem}>
          <Text style={styles.ingredientName}>{item.ingredient}</Text>
          <Text style={styles.ingredientMeasure}>{item.measure}</Text>
        </View>
      ))}

      <Text style={styles.sectionTitle}>Instructions</Text>
      <Text style={styles.instructions}>{recipe.instructions}</Text>

      <View style={styles.actionsContainer}>
        <Pressable
          style={styles.editButton}
          onPress={() => router.push(`/edit-recipe/${id}`)}
        >
          <FontAwesome name="pencil" size={18} color="#fff" />
          <Text style={styles.actionButtonText}>Edit Recipe</Text>
        </Pressable>

        <Pressable style={styles.deleteButton} onPress={handleDeleteRecipe}>
          <FontAwesome name="trash" size={18} color="#fff" />
          <Text style={styles.actionButtonText}>Delete Recipe</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },

  image: {
    width: "100%",
    height: 240,
    borderRadius: 18,
    marginBottom: 16,
  },

  imagePlaceholder: {
    width: "100%",
    height: 240,
    borderRadius: 18,
    backgroundColor: "#333",
    marginBottom: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000",
  },

  categoryRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 6,
    marginBottom: 18,
  },

  category: {
    fontSize: 16,
    color: "#555",
  },

  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  locationText: {
    fontSize: 16,
    color: "#555",
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 18,
    marginBottom: 10,
    color: "#000",
  },

  ingredientItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f5f5f5",
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },

  ingredientName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },

  ingredientMeasure: {
    fontSize: 16,
    color: "#555",
  },

  instructions: {
    fontSize: 16,
    lineHeight: 24,
    color: "#222",
    marginBottom: 24,
  },

  actionsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 40,
  },

  editButton: {
    flex: 1,
    backgroundColor: "#000",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },

  deleteButton: {
    flex: 1,
    backgroundColor: "#333",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },

  actionButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});