import { useState, useCallback } from "react";
import { View, Text, Image, ScrollView, StyleSheet, Alert } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { getRecipeById, deleteRecipe } from "@src/db";
import CustomButton from "@components/CustomButton";

export default function MyRecipeDetail() {
  const { id } = useLocalSearchParams();
  const [recipe, setRecipe] = useState(null);
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      async function load() {
        const data = await getRecipeById(id);
        setRecipe(data);
      }
      load();
    }, [id])
  );

    const handleDelete = async () => {
      Alert.alert(
        "Șterge rețeta",
        "Ești sigur că vrei să ștergi această rețetă?",
        [
          {
            text: "Anulează",
            style: "cancel",
          },
          {
            text: "Șterge",
            style: "destructive",
            onPress: async () => {
              try {
                await deleteRecipe(id);
                Alert.alert("Succes", "Rețeta a fost stearsă cu succes!");
                router.back();
              } catch (error) {
                console.error(error);
                Alert.alert("Eroare", "A aparut o eroare la stergerea rețetei!");
              };
            },
          },
        ],
        { cancelable: true }
      );
    }

  if (!recipe) return <Text>Se încarcă...</Text>;

  return (
    <ScrollView style={styles.container}>
      {recipe.image ? (
        <Image source={{ uri: recipe.image }} style={styles.image} />
      ) : (
        <View style={[styles.image, { backgroundColor: "#eee" }]} />
      )}
      <View style={styles.textContainer} >
        <Text style={styles.title}>{recipe.name}</Text>
        <Text style={styles.subtitle}>Ingrediente:</Text>
        <Text>{recipe.ingredients}</Text>
        <Text style={styles.subtitle}>Instrucțiuni:</Text>
        <Text>{recipe.instructions}</Text>
      </View>
      
      <CustomButton title="Editează rețeta" onPress={ () => 
        router.push({
          pathname: "/myrecipes/add",
          params: { edit: "true", id: recipe.id.toString() },
        }) } 
      />
      <CustomButton title="Șterge rețeta" type = "delete" onPress={ () => handleDelete() } 
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    padding: 16 
  },
  textContainer: {
    marginTop: 10,
    marginBottom: 20
  },
  image: { 
    width: "100%", 
    height: 200, 
    borderRadius: 10 
  },
  title: { 
    fontSize: 22, 
    fontWeight: "bold", 
    marginVertical: 10 
  },
  subtitle: { 
    fontSize: 18, 
    fontWeight: "600", 
    marginTop: 10 
  },
});
