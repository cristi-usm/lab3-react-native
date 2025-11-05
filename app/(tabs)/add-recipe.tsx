import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  ScrollView,
  Image,
  Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";

export default function AddRecipe() {
  const [recipeName, setRecipeName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [imageUri, setImageUri] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      Alert.alert(
        "Permission needed",
        "Please grant camera roll permissions to use this feature."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
      setImageUrl("");
    }
  };

  const validateForm = () => {
    if (!recipeName.trim()) {
      Alert.alert("Error", "Recipe name is required");
      return false;
    }
    if (!ingredients.trim()) {
      Alert.alert("Error", "Ingredients are required");
      return false;
    }
    if (!instructions.trim()) {
      Alert.alert("Error", "Instructions are required");
      return false;
    }
    return true;
  };

  const saveRecipe = async () => {
    if (!validateForm()) return;

    try {
      const recipe = {
        name: recipeName,
        ingredients,
        instructions,
        image: imageUri || imageUrl,
        createdAt: new Date().toISOString(),
      };

      // Import the database service
      const { databaseService } = await import(
        "../../src/database/DatabaseService"
      );

      await databaseService.addRecipe(recipe);

      Alert.alert("Success", "Recipe saved successfully!", [
        {
          text: "OK",
          onPress: () => {
            // Reset form
            setRecipeName("");
            setIngredients("");
            setInstructions("");
            setImageUri("");
            setImageUrl("");
          },
        },
      ]);
    } catch (error) {
      Alert.alert("Error", "Failed to save recipe");
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.formContainer}>
        <Text style={styles.title}>Add New Recipe</Text>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Recipe Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter recipe name"
            value={recipeName}
            onChangeText={setRecipeName}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Ingredients *</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="List ingredients (one per line)"
            value={ingredients}
            onChangeText={setIngredients}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Instructions *</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Enter cooking instructions"
            value={instructions}
            onChangeText={setInstructions}
            multiline
            numberOfLines={8}
            textAlignVertical="top"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Image</Text>

          <View style={styles.imageOptions}>
            <Pressable style={styles.imageButton} onPress={pickImage}>
              <Text style={styles.imageButtonText}>📷 Pick from Gallery</Text>
            </Pressable>

            <Text style={styles.orText}>OR</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter image URL"
              value={imageUrl}
              onChangeText={(text) => {
                setImageUrl(text);
                if (text) setImageUri(""); // Clear gallery image if URL is entered
              }}
            />
          </View>

          {(imageUri || imageUrl) && (
            <View style={styles.imagePreview}>
              <Image
                source={{ uri: imageUri || imageUrl }}
                style={styles.previewImage}
                onError={() => Alert.alert("Error", "Failed to load image")}
              />
            </View>
          )}
        </View>

        <Pressable style={styles.saveButton} onPress={saveRecipe}>
          <Text style={styles.saveButtonText}>Save Recipe</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  formContainer: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 24,
    textAlign: "center",
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  textArea: {
    minHeight: 100,
    maxHeight: 150,
  },
  imageOptions: {
    gap: 12,
  },
  imageButton: {
    backgroundColor: "#e3f2fd",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#2196f3",
    alignItems: "center",
  },
  imageButtonText: {
    color: "#2196f3",
    fontWeight: "500",
    fontSize: 16,
  },
  orText: {
    textAlign: "center",
    color: "#666",
    fontWeight: "500",
  },
  imagePreview: {
    marginTop: 12,
    alignItems: "center",
  },
  previewImage: {
    width: 200,
    height: 150,
    borderRadius: 8,
    backgroundColor: "#f0f0f0",
  },
  saveButton: {
    backgroundColor: "#ff6347",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 24,
    marginBottom: 32,
  },
  saveButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
