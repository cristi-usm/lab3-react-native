import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { View, Text, Image, ScrollView, StyleSheet } from "react-native";

const API = "https://www.themealdb.com/api/json/v1/1";

export default function RecipeDetails() {
  const { id } = useLocalSearchParams();
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API}/lookup.php?i=${id}`);
        const json = await res.json();
        setMeal(json.meals?.[0] || null);
      } catch (e) {
        console.log(e);
      }
    })();
  }, [id]);

  if (!meal)
    return (
      <View style={s.center}>
        <Text>Loading...</Text>
      </View>
    );

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const meas = meal[`strMeasure${i}`];
    if (ing) ingredients.push(`${ing} - ${meas}`);
  }

  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16 }}>
      <Image source={{ uri: meal.strMealThumb }} style={s.img} />
      <Text style={s.title}>{meal.strMeal}</Text>
      <Text style={s.meta}>
        {meal.strCategory} • {meal.strArea}
      </Text>
      <Text style={s.h2}>Ingredients</Text>
      {ingredients.map((line, idx) => (
        <Text key={idx} style={s.li}>
          • {line}
        </Text>
      ))}
      <Text style={s.h2}>Instructions</Text>
      <Text style={s.p}>{meal.strInstructions}</Text>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  img: { width: "100%", height: 220, borderRadius: 12 },
  title: { fontSize: 24, fontWeight: "800", marginTop: 12 },
  meta: { color: "#666", marginBottom: 12 },
  h2: { fontSize: 18, fontWeight: "700", marginTop: 12 },
  li: { marginVertical: 2 },
  p: { marginTop: 6, lineHeight: 20 },
});
