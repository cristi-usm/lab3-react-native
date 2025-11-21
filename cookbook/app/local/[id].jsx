import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, Text, Image, StyleSheet } from 'react-native';
import { getRecipeById } from '../../lib/db';

export default function LocalRecipeDetailsScreen() {
  const { id } = useLocalSearchParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    if (!id) return;
    const r = getRecipeById(Number(id));
    setRecipe(r);
  }, [id]);

  if (!recipe) return <Text style={{ padding: 16 }}>Rețeta nu a fost găsită.</Text>;

  return (
    <ScrollView style={styles.container}>
      {recipe.imageUri ? (
        <Image source={{ uri: recipe.imageUri }} style={styles.image} />
      ) : null}

      <Text style={styles.title}>{recipe.name}</Text>

      <Text style={styles.section}>Ingrediente:</Text>
      <Text>{recipe.ingredients}</Text>

      <Text style={styles.section}>Instrucțiuni:</Text>
      <Text>{recipe.instructions}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  image: { width: '100%', height: 200, borderRadius: 10, marginBottom: 12 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  section: { marginTop: 12, fontWeight: 'bold' },
});
