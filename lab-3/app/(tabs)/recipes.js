import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  Image,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { searchMeals } from "../../api/mealdb";
import { initDatabase } from "../../db";

export default function RecipesScreen() {
  const router = useRouter();

  const [searchText, setSearchText] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    initDatabase();
    fetchRecipes("chicken");
  }, []);

  async function fetchRecipes(query) {
    try {
      setLoading(true);
      const meals = await searchMeals(query);
      setRecipes(meals);
    } catch (error) {
      console.log("Error fetching recipes:", error);
    } finally {
      setLoading(false);
    }
  }

  function handleSearch() {
    if (!searchText.trim()) {
      fetchRecipes("chicken");
      return;
    }

    fetchRecipes(searchText.trim());
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Discover Recipes</Text>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search recipe..."
          placeholderTextColor="#777"
          value={searchText}
          onChangeText={setSearchText}
          onSubmitEditing={handleSearch}
        />

        <Pressable style={styles.searchButton} onPress={handleSearch}>
          <Text style={styles.searchButtonText}>Search</Text>
        </Pressable>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#000" />
      ) : (
        <FlatList
          data={recipes}
          keyExtractor={(item) => item.idMeal}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <Pressable
              style={styles.card}
              onPress={() => router.push(`/recipe/${item.idMeal}`)}
            >
              <Image source={{ uri: item.strMealThumb }} style={styles.cardImage} />

              <View style={styles.overlay}>
                <Text style={styles.recipeTitle}>{item.strMeal}</Text>

                <View style={styles.metaRow}>
                  <Text style={styles.recipeMeta}>{item.strCategory}</Text>

                  <View style={styles.locationRow}>
                    <FontAwesome name="map-marker" size={14} color="white" />
                    <Text style={styles.recipeMeta}>{item.strArea}</Text>
                  </View>
                </View>
              </View>
            </Pressable>
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No recipes found.</Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#ffffff",
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#000",
  },

  searchContainer: {
    flexDirection: "row",
    marginBottom: 16,
    gap: 8,
  },

  searchInput: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#dcdcdc",
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
    color: "#000",
  },

  searchButton: {
    backgroundColor: "#000",
    paddingHorizontal: 16,
    justifyContent: "center",
    borderRadius: 12,
  },

  searchButtonText: {
    color: "#fff",
    fontWeight: "bold",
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

  emptyText: {
    textAlign: "center",
    marginTop: 30,
    fontSize: 16,
    color: "#555",
  },
});