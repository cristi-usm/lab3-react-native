import { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { getAllRecipes } from "@src/db";
import CustomButton from "@components/CustomButton";
import RecipeCardLocal from "@components/RecipeCardLocal";

export default function MyRecipes() {
  const [recipes, setRecipes] = useState([]);
  const router = useRouter();

  async function loadRecipes() {
    const data = await getAllRecipes();
    console.log(data);
    setRecipes(data);
  }

  useFocusEffect(
    useCallback(() => {
      loadRecipes();
    }, [])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Rețetele mele</Text>

      <FlatList
        data={recipes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <RecipeCardLocal item={item} />
        )}
      />
      <CustomButton title={"➕ Adaugă o rețetă nouă"} onPress={() => router.push("/myrecipes/add")}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  card: { flexDirection: "row", alignItems: "center", marginVertical: 8 },
  image: { width: 70, height: 70, borderRadius: 10, marginRight: 10 },
  name: { fontSize: 16 },
  link: { textAlign: "center", marginTop: 20, color: "#007AFF" },
});
