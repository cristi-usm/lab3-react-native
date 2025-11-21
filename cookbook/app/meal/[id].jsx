import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, Text, Image, StyleSheet } from 'react-native';

export default function MealDetailsScreen() {
  const { id } = useLocalSearchParams();
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then(r => r.json())
      .then(d => setMeal(d.meals?.[0] ?? null))
      .catch(console.log);
  }, [id]);

  if (!meal) return <Text style={{ padding: 16 }}>Se încarcă...</Text>;

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ing && ing.trim()) ingredients.push(`${ing} - ${measure ?? ''}`);
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: meal.strMealThumb }} style={styles.image} />
      <Text style={styles.title}>{meal.strMeal}</Text>

      <Text style={styles.section}>Ingrediente:</Text>
      {ingredients.map((line, idx) => (
        <Text key={idx}>• {line}</Text>
      ))}

      <Text style={styles.section}>Instrucțiuni:</Text>
      <Text>{meal.strInstructions}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  image: { width: '100%', height: 200, borderRadius: 10, marginBottom: 12 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  section: { marginTop: 12, fontWeight: 'bold' },
});
