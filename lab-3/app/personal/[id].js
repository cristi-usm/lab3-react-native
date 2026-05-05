import { useCallback, useState } from 'react';
import {
  View, Text, ScrollView, Image, Pressable, StyleSheet, Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter, useFocusEffect, Stack } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { getRecipeById, deleteRecipe } from '../../db';

function parseIngredients(text) {
  if (!text) return [];
  return text.split('\n').filter(Boolean).map((line) => {
    const [name, ...rest] = line.split('|');
    return { name: (name || '').trim(), measure: (rest.join('|') || '').trim() };
  });
}

export default function PersonalRecipeDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [recipe, setRecipe] = useState(null);

  useFocusEffect(
    useCallback(() => {
      setRecipe(getRecipeById(Number(id)));
    }, [id])
  );

  if (!recipe) {
    return (
      <View style={styles.center}>
        <Text>Reteta nu a fost gasita.</Text>
      </View>
    );
  }

  const onDelete = () => {
    Alert.alert(
      'Sterge reteta',
      'Esti sigur ca vrei sa stergi aceasta reteta?',
      [
        { text: 'Anuleaza', style: 'cancel' },
        {
          text: 'Sterge', style: 'destructive',
          onPress: () => { deleteRecipe(recipe.id); router.back(); },
        },
      ]
    );
  };

  const ingredients = parseIngredients(recipe.ingredients);

  return (
    <ScrollView style={styles.container}>
      <Stack.Screen options={{ title: recipe.name }} />
      {recipe.image ? (
        <Image source={{ uri: recipe.image }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.fallback]}>
          <Text style={{ fontSize: 64 }}>🍳</Text>
        </View>
      )}
      <View style={styles.body}>
        <Text style={styles.title}>{recipe.name}</Text>

        <Text style={styles.section}>Ingrediente</Text>
        {ingredients.length === 0 ? (
          <Text style={styles.text}>—</Text>
        ) : (
          ingredients.map((ing, i) => (
            <View key={i} style={styles.ingRow}>
              <Text style={styles.ingDot}>•</Text>
              <Text style={styles.ingName}>{ing.name}</Text>
              <Text style={styles.ingMeasure}>{ing.measure}</Text>
            </View>
          ))
        )}

        <Text style={styles.section}>Instructiuni</Text>
        <Text style={styles.text}>{recipe.instructions}</Text>

        <View style={styles.actions}>
          <Pressable
            style={[styles.btn, styles.editBtn]}
            onPress={() => router.push(`/personal/new?editId=${recipe.id}`)}
          >
            <FontAwesome name="pencil" size={14} color="#fff" />
            <Text style={styles.btnText}>  Editeaza</Text>
          </Pressable>
          <Pressable style={[styles.btn, styles.deleteBtn]} onPress={onDelete}>
            <FontAwesome name="trash" size={14} color="#fff" />
            <Text style={styles.btnText}>  Sterge</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  image: { width: '100%', height: 250 },
  fallback: { backgroundColor: '#ffe0d0', justifyContent: 'center', alignItems: 'center' },
  body: { padding: 16 },
  title: { fontSize: 26, fontWeight: '800', color: '#1a1a1a' },
  section: { fontSize: 18, fontWeight: '700', color: '#ff7043', marginTop: 20, marginBottom: 8 },
  text: { fontSize: 15, lineHeight: 22, color: '#444' },
  ingRow: { flexDirection: 'row', paddingVertical: 4, alignItems: 'center' },
  ingDot: { color: '#ff7043', marginRight: 8, fontSize: 18 },
  ingName: { flex: 1, color: '#333' },
  ingMeasure: { color: '#888', fontStyle: 'italic' },
  actions: { flexDirection: 'row', marginTop: 24, gap: 12 },
  btn: {
    flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center',
    paddingVertical: 12, borderRadius: 8,
  },
  editBtn: { backgroundColor: '#ff7043' },
  deleteBtn: { backgroundColor: '#e74c3c' },
  btnText: { color: '#fff', fontWeight: '700' },
});
