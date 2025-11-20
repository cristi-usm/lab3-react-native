// app/category/[name].js
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { listByCategory } from '../../lib/api';
import RecipeCard from '../../components/RecipeCard';

export default function Category() {
  const { name } = useLocalSearchParams();
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      const list = await listByCategory(name || 'Seafood');
      if (mounted) setMeals(list || []);
      setLoading(false);
    })();
    return () => { mounted = false; };
  }, [name]);

  if (loading) return (
    <View style={{ padding: 12 }}><ActivityIndicator size="large" /></View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Categorie: {name}</Text>
      <FlatList
        data={meals}
        keyExtractor={item => item.idMeal}
        renderItem={({ item }) => <RecipeCard meal={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
});
