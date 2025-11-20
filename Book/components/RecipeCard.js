// components/RecipeCard.js
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function RecipeCard({ meal }) {
  return (
    <TouchableOpacity style={styles.card}>
      {meal.strMealThumb ? <Image source={{ uri: meal.strMealThumb }} style={styles.image} /> : null}
      <View style={styles.info}>
        <Text style={styles.name}>{meal.strMeal}</Text>
        <Link href={`/details/${meal.idMeal}`}><Text style={styles.link}>Vezi detalii</Text></Link>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', padding: 8, marginVertical: 6, borderWidth: 1, borderRadius: 8, overflow: 'hidden' },
  image: { width: 80, height: 80, marginRight: 8, borderRadius: 6 },
  info: { flex: 1, justifyContent: 'center' },
  name: { fontWeight: '600' },
  link: { color: 'blue', marginTop: 6 },
});
