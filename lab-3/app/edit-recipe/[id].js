import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Image,
  ScrollView,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useLocalSearchParams, useRouter } from "expo-router";
import { getRecipeById, initDatabase, updateRecipe } from "../../db";

export default function EditRecipeScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [image, setImage] = useState("");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [ingredients, setIngredients] = useState([
    { ingredient: "", measure: "" },
  ]);
  const [instructions, setInstructions] = useState("");

  useEffect(() => {
    loadRecipe();
  }, [id]);

  async function loadRecipe() {
    try {
      await initDatabase();
      const recipe = await getRecipeById(id);

      if (recipe) {
        setImage(recipe.image || "");
        setName(recipe.name || "");
        setCategory(recipe.category || "");
        setCuisine(recipe.cuisine || "");
        setIngredients(recipe.ingredients || [{ ingredient: "", measure: "" }]);
        setInstructions(recipe.instructions || "");
      }
    } catch (error) {
      console.log("Error loading recipe:", error);
    } finally {
      setLoading(false);
    }
  }

  async function pickImage() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission required", "Gallery permission is required.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
      allowsEditing: true,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  }

  function addIngredientField() {
    setIngredients([...ingredients, { ingredient: "", measure: "" }]);
  }

  function removeIngredientField(index) {
    if (ingredients.length === 1) return;

    const updatedIngredients = ingredients.filter(
      (_, itemIndex) => itemIndex !== index
    );

    setIngredients(updatedIngredients);
  }

  function updateIngredient(index, field, value) {
    const updatedIngredients = [...ingredients];
    updatedIngredients[index][field] = value;
    setIngredients(updatedIngredients);
  }

  async function handleUpdateRecipe() {
    if (
      !name.trim() ||
      !category.trim() ||
      !cuisine.trim() ||
      !instructions.trim()
    ) {
      Alert.alert("Validation error", "Please fill all required fields.");
      return;
    }

    const validIngredients = ingredients.filter(
      (item) => item.ingredient.trim() && item.measure.trim()
    );

    if (validIngredients.length === 0) {
      Alert.alert("Validation error", "Please add at least one ingredient.");
      return;
    }

    try {
      await updateRecipe(id, {
        image,
        name,
        category,
        cuisine,
        ingredients: validIngredients,
        instructions,
      });

      Alert.alert("Success", "Recipe updated successfully.");
      router.replace("/personal");
    } catch (error) {
      console.log("Error updating recipe:", error);
      Alert.alert("Error", "Could not update recipe.");
    }
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.label}>Recipe Image</Text>

      <Pressable style={styles.imagePicker} onPress={pickImage}>
        {image ? (
          <Image source={{ uri: image }} style={styles.selectedImage} />
        ) : (
          <View style={styles.imagePlaceholder}>
            <FontAwesome name="image" size={36} color="#555" />
            <Text style={styles.imageText}>Tap to select image</Text>
          </View>
        )}
      </Pressable>

      <Text style={styles.label}>Recipe Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Example: Chicken Pasta"
        placeholderTextColor="#777"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Category</Text>
      <TextInput
        style={styles.input}
        placeholder="Example: Chicken"
        placeholderTextColor="#777"
        value={category}
        onChangeText={setCategory}
      />

      <Text style={styles.label}>Cuisine</Text>
      <TextInput
        style={styles.input}
        placeholder="Example: Italian"
        placeholderTextColor="#777"
        value={cuisine}
        onChangeText={setCuisine}
      />

      <View style={styles.sectionHeader}>
        <Text style={styles.label}>Ingredients</Text>

        <Pressable style={styles.addButton} onPress={addIngredientField}>
          <FontAwesome name="plus" size={14} color="#fff" />
          <Text style={styles.addButtonText}>Add</Text>
        </Pressable>
      </View>

      {ingredients.map((item, index) => (
        <View key={index} style={styles.ingredientRow}>
          <TextInput
            style={[styles.input, styles.ingredientInput]}
            placeholder="Ingredient"
            placeholderTextColor="#777"
            value={item.ingredient}
            onChangeText={(value) =>
              updateIngredient(index, "ingredient", value)
            }
          />

          <TextInput
            style={[styles.input, styles.measureInput]}
            placeholder="Measure"
            placeholderTextColor="#777"
            value={item.measure}
            onChangeText={(value) => updateIngredient(index, "measure", value)}
          />

          <Pressable
            style={styles.deleteIngredientButton}
            onPress={() => removeIngredientField(index)}
          >
            <FontAwesome name="trash" size={18} color="#fff" />
          </Pressable>
        </View>
      ))}

      <Text style={styles.label}>Instructions</Text>
      <TextInput
        style={styles.textArea}
        placeholder="Write cooking instructions..."
        placeholderTextColor="#777"
        value={instructions}
        onChangeText={setInstructions}
        multiline
        textAlignVertical="top"
      />

      <Pressable style={styles.saveButton} onPress={handleUpdateRecipe}>
        <Text style={styles.saveButtonText}>Update Recipe</Text>
      </Pressable>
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

  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 8,
  },

  imagePicker: {
    height: 190,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#f5f5f5",
    marginBottom: 18,
    overflow: "hidden",
  },

  imagePlaceholder: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  imageText: {
    marginTop: 8,
    color: "#555",
    fontSize: 15,
  },

  selectedImage: {
    width: "100%",
    height: "100%",
  },

  input: {
    backgroundColor: "#f5f5f5",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: "#000",
    marginBottom: 16,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  addButton: {
    backgroundColor: "#000",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
    marginBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  addButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  ingredientRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  ingredientInput: {
    flex: 1.4,
  },

  measureInput: {
    flex: 1,
  },

  deleteIngredientButton: {
    width: 48,
    height: 48,
    backgroundColor: "#000",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },

  textArea: {
    minHeight: 150,
    backgroundColor: "#f5f5f5",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: "#000",
    marginBottom: 20,
  },

  saveButton: {
    backgroundColor: "#000",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 40,
  },

  saveButtonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
  },
});