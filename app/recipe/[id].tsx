import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useLocalSearchParams, Stack } from "expo-router";
import { themealdbService } from "../../src/services/TheMealDBService";
import { databaseService } from "../../src/database/DatabaseService";

interface RecipeDetails {
  id: string;
  name: string;
  image: string;
  category?: string;
  area?: string;
  instructions: string;
  ingredients: { name: string; measure: string }[];
}

export default function RecipeDetails() {
  const { id, source } = useLocalSearchParams<{ id: string; source: string }>();
  const [recipe, setRecipe] = useState<RecipeDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (source === "api") {
      loadApiRecipe(id);
    } else {
      loadLocalRecipe(id);
    }
  }, [id, source]);

  const loadApiRecipe = async (recipeId: string) => {
    try {
      const recipeDetails = await themealdbService.getRecipeById(recipeId);

      if (recipeDetails) {
        setRecipe({
          id: recipeDetails.idMeal,
          name: recipeDetails.strMeal,
          image: recipeDetails.strMealThumb,
          category: recipeDetails.strCategory,
          area: recipeDetails.strArea,
          instructions: recipeDetails.strInstructions || "",
          ingredients: recipeDetails.ingredients,
        });
      }
    } catch (error) {
      Alert.alert("Error", "Failed to load recipe details");
    } finally {
      setLoading(false);
    }
  };

  const loadLocalRecipe = async (recipeId: string) => {
    try {
      const localRecipe = await databaseService.getRecipeById(
        parseInt(recipeId)
      );

      if (localRecipe) {
        // Parse ingredients from text format to array
        const ingredientLines = localRecipe.ingredients
          .split("\n")
          .filter((line) => line.trim());
        const ingredients = ingredientLines.map((line) => ({
          name: line.trim(),
          measure: "",
        }));

        setRecipe({
          id: localRecipe.id?.toString() || recipeId,
          name: localRecipe.name,
          image: localRecipe.image || "",
          instructions: localRecipe.instructions,
          ingredients,
        });
      }
    } catch (error) {
      Alert.alert("Error", "Failed to load recipe details");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Stack.Screen options={{ title: "Loading..." }} />
        <ActivityIndicator size="large" color="#ff6347" />
      </View>
    );
  }

  if (!recipe) {
    return (
      <View style={styles.errorContainer}>
        <Stack.Screen options={{ title: "Error" }} />
        <Text style={styles.errorText}>Recipe not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Stack.Screen options={{ title: recipe.name }} />

      <Image source={{ uri: recipe.image }} style={styles.heroImage} />

      <View style={styles.content}>
        <Text style={styles.title}>{recipe.name}</Text>

        {(recipe.category || recipe.area) && (
          <View style={styles.metaContainer}>
            {recipe.category && (
              <View style={styles.metaTag}>
                <Text style={styles.metaText}>{recipe.category}</Text>
              </View>
            )}
            {recipe.area && (
              <View style={styles.metaTag}>
                <Text style={styles.metaText}>{recipe.area}</Text>
              </View>
            )}
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ingredients</Text>
          {recipe.ingredients.map((ingredient, index) => (
            <View key={index} style={styles.ingredientItem}>
              <Text style={styles.ingredientName}>{ingredient.name}</Text>
              {ingredient.measure && (
                <Text style={styles.ingredientMeasure}>
                  {ingredient.measure}
                </Text>
              )}
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Instructions</Text>
          <Text style={styles.instructionsText}>{recipe.instructions}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  errorText: {
    fontSize: 18,
    color: "#666",
  },
  heroImage: {
    width: "100%",
    height: 250,
    backgroundColor: "#f0f0f0",
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 12,
  },
  metaContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
  metaTag: {
    backgroundColor: "#e8f5e8",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    borderWidth: 1,
    borderColor: "#4caf50",
  },
  metaText: {
    color: "#4caf50",
    fontSize: 14,
    fontWeight: "500",
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 16,
  },
  ingredientItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "#fff",
    marginBottom: 4,
    borderRadius: 8,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  ingredientName: {
    fontSize: 16,
    color: "#333",
    flex: 1,
  },
  ingredientMeasure: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  instructionsText: {
    fontSize: 16,
    color: "#333",
    lineHeight: 24,
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 8,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
});
