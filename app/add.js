import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  Image,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { addRecipe, initDb } from "../lib/db";
import { useRouter } from "expo-router";

export default function AddRecipe() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [area, setArea] = useState("");
  const [ingList, setIngList] = useState([{ name: "", amount: "" }]);
  const [instructions, setInstructions] = useState("");
  const [image, setImage] = useState("");
  const router = useRouter();

  const pickImage = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return;
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });
    if (!res.canceled) setImage(res.assets[0].uri);
  };

  const addIngField = () => {
    setIngList([...ingList, { name: "", amount: "" }]);
  };

  const updateIngredient = (index, field, value) => {
    const updatedList = [...ingList];
    updatedList[index][field] = value;
    setIngList(updatedList);
  };

  const onSave = async () => {
    await initDb();
    if (name.trim().length < 3) return;

    // Фильтруем пустые ингредиенты
    const filteredIngredients = ingList.filter((ing) => ing.name.trim() !== "");

    await addRecipe({
      name: name.trim(),
      image,
      ingredients: filteredIngredients,
      instructions,
      category,
      area,
    });
    router.back();
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={s.h1}>Add Recipe</Text>

      <Pressable style={s.imagePicker} onPress={pickImage}>
        {image ? (
          <Image
            source={{ uri: image }}
            style={{ width: "100%", height: "100%" }}
          />
        ) : (
          <Text style={{ color: "#777" }}>Tap to select image</Text>
        )}
      </Pressable>

      <TextInput
        placeholder="Recipe Name"
        value={name}
        onChangeText={setName}
        style={s.input}
      />
      <TextInput
        placeholder="Category"
        value={category}
        onChangeText={setCategory}
        style={s.input}
      />
      <TextInput
        placeholder="Cuisine (Area)"
        value={area}
        onChangeText={setArea}
        style={s.input}
      />

      <Text style={{ marginTop: 16, marginBottom: 8, fontWeight: "600" }}>
        Ingredients:
      </Text>

      {ingList.map((ingredient, index) => (
        <View
          key={index}
          style={{
            flexDirection: "row",
            gap: 8,
            alignItems: "center",
            marginBottom: 8,
          }}
        >
          <TextInput
            placeholder="Ingredient name"
            value={ingredient.name}
            onChangeText={(text) => updateIngredient(index, "name", text)}
            style={[s.input, { flex: 2 }]}
          />
          <TextInput
            placeholder="Amount (g, ml, etc.)"
            value={ingredient.amount}
            onChangeText={(text) => updateIngredient(index, "amount", text)}
            style={[s.input, { flex: 1 }]}
          />
        </View>
      ))}

      <Pressable
        style={[s.btn, { alignSelf: "flex-start" }]}
        onPress={addIngField}
      >
        <Text style={{ color: "#fff" }}>+ Add Ingredient</Text>
      </Pressable>

      <TextInput
        placeholder="Instructions"
        value={instructions}
        onChangeText={setInstructions}
        style={[s.input, { height: 120, textAlignVertical: "top" }]}
        multiline
      />

      <Pressable
        style={[s.btn, { marginTop: 16, alignSelf: "flex-start" }]}
        onPress={onSave}
      >
        <Text style={{ color: "#fff", fontWeight: "700" }}>Save Recipe</Text>
      </Pressable>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  h1: { fontSize: 24, fontWeight: "800", marginBottom: 12 },
  imagePicker: {
    height: 160,
    backgroundColor: "#eee",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
    marginTop: 10,
  },
  btn: {
    backgroundColor: "#ff6b00",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
  },
});
