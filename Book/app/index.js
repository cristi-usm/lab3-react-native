// app/index.js
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList } from 'react-native';
import RecipeCard from '../components/RecipeCard';
import { fetchMealsBySearch } from '../lib/api';

export default function Home() {
  const [query, setQuery] = useState('');
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    if (query.trim()) {
      fetchMealsBySearch(query).then(res => setRecipes(res || []));
    } else {
      setRecipes([]);
    }
  }, [query]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🍲 Cook Book App</Text>
      <TextInput
        style={styles.input}
        placeholder="Caută rețete..."
        value={query}
        onChangeText={setQuery}
      />
      <FlatList
        data={recipes}
        keyExtractor={item => String(item.idMeal)}
        renderItem={({ item }) => <RecipeCard recipe={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 12, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 8, marginBottom: 12 },
});
