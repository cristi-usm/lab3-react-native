import { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, Image, StyleSheet, ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { getMealById, extractIngredients } from '../../api/mealdb';

export default function RecipeDetail() {
  const { id } = useLocalSearchParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    getMealById(id)
      .then((m) => mounted && setMeal(m))
      .finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#ff7043" />
      </View>
    );
  }

  if (!meal) {
    return (
      <View style={styles.center}>
        <Text>Reteta nu a fost gasita.</Text>
      </View>
    );
  }

  const ingredients = extractIngredients(meal);

  return (
    <ScrollView style={styles.container}>
      <Stack.Screen options={{ title: meal.strMeal }} />
      <Image source={{ uri: meal.strMealThumb }} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.title}>{meal.strMeal}</Text>
        <Text style={styles.meta}>{meal.strCategory} · {meal.strArea}</Text>

        <Text style={styles.section}>Ingrediente</Text>

        {ingredients.map((ing, i) => (
          <View key={i} style={styles.ingRow}>
            <Text style={styles.ingDot}>•</Text>
            <Text style={styles.ingName}>{ing.name}</Text>
            <Text style={styles.ingMeasure}>{ing.measure}</Text>
          </View>
        ))}

        <Text style={styles.section}>Instructiuni</Text>
        <Text style={styles.instructions}>{meal.strInstructions}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff8f0' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  image: { width: '100%', height: 250 },
  body: { padding: 16 },
  title: { fontSize: 24, fontWeight: '800', color: '#333' },
  meta: { fontSize: 14, color: '#888', marginTop: 4 },
  section: { fontSize: 18, fontWeight: '700', color: '#ff7043', marginTop: 20, marginBottom: 8 },
  ingRow: { flexDirection: 'row', paddingVertical: 4, alignItems: 'center' },
  ingDot: { color: '#ff7043', marginRight: 8, fontSize: 18 },
  ingName: { flex: 1, color: '#333' },
  ingMeasure: { color: '#888', fontStyle: 'italic' },
  instructions: { fontSize: 15, lineHeight: 22, color: '#444' },
});
