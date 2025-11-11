import { useEffect, useState } from "react";
import { View, Text, Image, ScrollView, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { getMealById } from "@src/services/api";

export default function RecipeDetail() {
  const { id } = useLocalSearchParams();
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    async function fetchMeal() {
      const result = await getMealById(id);
      setMeal(result);
    }
    fetchMeal();
  }, [id]);

  if (!meal) return <Text>Se încarcă...</Text>;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: meal.strMealThumb }} style={styles.image} />
      <Text style={styles.title}>{meal.strMeal}</Text>
      <Text style={styles.subtitle}>Ingrediente:</Text>
      {Array.from({ length: 20 }, (_, i) => {
        const ingredient = meal[`strIngredient${i + 1}`];
        const measure = meal[`strMeasure${i + 1}`];
        return ingredient ? (
          <Text key={i}>• {ingredient} - {measure}</Text>
        ) : null;
      })}
      <Text style={styles.subtitle}>Instrucțiuni:</Text>
      <Text>{meal.strInstructions}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: 16,
    marginTop: 15,
    marginBottom: 25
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
