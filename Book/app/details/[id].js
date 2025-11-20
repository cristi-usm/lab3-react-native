// app/details/[id].js
import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Image, StyleSheet, ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { getMealById } from '../../lib/api';

export default function Details() {
  const { id } = useLocalSearchParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      const m = await getMealById(id);
      if (mounted) setMeal(m);
      setLoading(false);
    })();
    return () => { mounted = false; };
  }, [id]);

  if (loading) return (
    <View style={{ padding: 12 }}><ActivityIndicator size="large" /></View>
  );

  if (!meal) return (
    <View style={{ padding: 12 }}><Text>Nu am găsit rețeta.</Text></View>
  );

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const qty = meal[`strMeasure${i}`];
    if (ing && ing.trim()) ingredients.push(`${ing} — ${qty || ''}`);
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{meal.strMeal}</Text>
      {meal.strMealThumb ? <Image source={{ uri: meal.strMealThumb }} style={styles.image} /> : null}

      <Text style={styles.section}>Ingrediente</Text>
      {ingredients.map((it, idx) => <Text key={idx} style={styles.textItem}>{it}</Text>)}

      <Text style={styles.section}>Instrucțiuni</Text>
      <Text style={styles.textItem}>{meal.strInstructions}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 8 },
  image: { width: '100%', height: 220, borderRadius: 8, marginBottom: 12 },
  section: { marginTop: 8, fontWeight: '700' },
  textItem: { marginTop: 4 },
});
