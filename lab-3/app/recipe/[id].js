import { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { getMealById } from "../../api/mealdb";

export default function RecipeDetailsScreen() {
  const { id } = useLocalSearchParams();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchRecipeDetails();
  }, [id]);

  async function fetchRecipeDetails() {
    try {
      setLoading(true);
      const meal = await getMealById(id);
      setRecipe(meal);
    } catch (error) {
      console.log("Error fetching recipe details:", error);
    } finally {
      setLoading(false);
    }
  }

  function getIngredients() {
    if (!recipe) return [];

    const ingredients = [];

    for (let i = 1; i <= 20; i++) {
      const ingredient = recipe[`strIngredient${i}`];
      const measure = recipe[`strMeasure${i}`];

      if (ingredient && ingredient.trim()) {
        ingredients.push({
          id: i.toString(),
          name: ingredient,
          measure: measure || "",
        });
      }
    }

    return ingredients;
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
      <Image source={{ uri: recipe.strMealThumb }} style={styles.image} />

      <Text style={styles.title}>{recipe.strMeal}</Text>

      <View style={styles.categoryRow}>
        <Text style={styles.category}>{recipe.strCategory}</Text>

        <View style={styles.locationContainer}>
          <FontAwesome name="map-marker" size={16} color="#555" />
          <Text style={styles.locationText}>{recipe.strArea}</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Ingredients</Text>

      {getIngredients().map((item) => (
        <View key={item.id} style={styles.ingredientItem}>
          <Text style={styles.ingredientName}>{item.name}</Text>
          <Text style={styles.ingredientMeasure}>{item.measure}</Text>
        </View>
      ))}

      <Text style={styles.sectionTitle}>Instructions</Text>

      <Text style={styles.instructions}>{recipe.strInstructions}</Text>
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
    marginBottom: 30,
  },
});