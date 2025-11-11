import { useState, useEffect } from "react";
import { View, Text, Pressable, StyleSheet, Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams, useRouter } from "expo-router"; 
import { saveRecipe , updateRecipe , getRecipeById } from "@src/db";
import CustomInput from "@components/CustomInput";

export default function AddRecipe() {
  const { edit, id } = useLocalSearchParams();
  const isEdit = edit === "true";
  const router = useRouter();

  const [name, setName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    if (isEdit && id) {
      (async () => {
        const recipe = await getRecipeById(id);
        if (recipe) {
          setName(recipe.name);
          setIngredients(recipe.ingredients);
          setInstructions(recipe.instructions);
          setImage(recipe.image);
        }
      })();
    }
  }, [isEdit, id]);

  async function pickImage() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });
    if (!result.canceled) setImage(result.assets[0].uri);
  }

  async function handleSave() {
    if (!name || !ingredients || !instructions) {
      Alert.alert("Eroare", "Completează toate câmpurile!");
      return;
    }

    try{
      if(isEdit) {
        await updateRecipe(id, name, ingredients, instructions, image);
        Alert.alert("Succes", "Rețeta a fost editată cu succes!");
      } else {
        await saveRecipe(name, ingredients, instructions, image);
        Alert.alert("Succes", "Rețeta a fost salvată cu succes!");
      }
      router.back();
    } catch (error) {
      console.error(error);
      Alert.alert("Eroare", "A apărut o eroare la salvarea rețetei!");
    } finally {
      setName(""); 
      setIngredients(""); 
      setInstructions(""); 
      setImage("");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Adaugă o rețetă</Text>
      
      <CustomInput onChangeText={setName} value={name} placeholder="Nume" multiline={false} numberOfLines={1} />
      <CustomInput onChangeText={setIngredients} value={ingredients} placeholder="Ingrediente" />
      <CustomInput onChangeText={setInstructions} value={instructions} placeholder="Instrucțiuni" multiline={true}/>

      <Pressable style={styles.button} onPress={pickImage}>
        <Text style={styles.buttonText}>Alege o imagine</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Salvează</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 8, marginVertical: 6 },
  button: { backgroundColor: "#ff914d", padding: 10, borderRadius: 8, alignItems: "center", marginVertical: 6 },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
