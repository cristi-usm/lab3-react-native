import {
  View,
  Text,
  TextInput,
  Image,
  ScrollView,
  StyleSheet,
  Pressable,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { getRecipeById, updateRecipe, deleteRecipe } from '../../db';

export default function PersonalRecipeDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [recipe, setRecipe] = useState(null);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [instructions, setInstructions] = useState('');
  const [image, setImage] = useState('');

  const loadRecipe = async () => {
    const r = await getRecipeById(Number(id));
    setRecipe(r);
    if (r) {
      setName(r.name);
      setIngredients(r.ingredients);
      setInstructions(r.instructions);
      setImage(r.image || '');
    }
  };

  useEffect(() => {
    loadRecipe();
  }, [id]);

  const handleSave = async () => {
    if (!name.trim() || !ingredients.trim() || !instructions.trim()) {
      Alert.alert('Eroare', 'Completează toate câmpurile.');
      return;
    }

    await updateRecipe(
      Number(id),
      name.trim(),
      ingredients.trim(),
      instructions.trim(),
      image || null
    );
    setEditing(false);
    await loadRecipe();
    Alert.alert('Succes', 'Rețeta a fost actualizată.');
  };

  const handleDelete = () => {
    Alert.alert(
      'Ștergere',
      'Ești sigur că vrei să ștergi această rețetă?',
      [
        { text: 'Anulează', style: 'cancel' },
        {
          text: 'Șterge',
          style: 'destructive',
          onPress: async () => {
            await deleteRecipe(Number(id));
            router.back();
          },
        },
      ]
    );
  };

  if (!recipe) {
    return (
      <View style={styles.center}>
        <Text style={{ color: 'white' }}>Rețeta nu a fost găsită.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {image ? (
        <Image source={{ uri: image }} style={styles.image} />
      ) : null}

      {editing ? (
        <>
          <Text style={styles.label}>Nume</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
          />
          <Text style={styles.label}>Ingrediente</Text>
          <TextInput
            style={[styles.input, styles.multiline]}
            value={ingredients}
            onChangeText={setIngredients}
            multiline
          />
          <Text style={styles.label}>Instrucțiuni</Text>
          <TextInput
            style={[styles.input, styles.multiline]}
            value={instructions}
            onChangeText={setInstructions}
            multiline
          />
          <Text style={styles.label}>Imagine (URL)</Text>
          <TextInput
            style={styles.input}
            value={image}
            onChangeText={setImage}
          />

          <Pressable style={styles.saveBtn} onPress={handleSave}>
            <Text style={styles.saveText}>Salvează</Text>
          </Pressable>

          <Pressable
            style={[styles.saveBtn, { backgroundColor: '#6b7280' }]}
            onPress={() => setEditing(false)}
          >
            <Text style={styles.saveText}>Renunță</Text>
          </Pressable>
        </>
      ) : (
        <>
          <Text style={styles.title}>{recipe.name}</Text>
          <Text style={styles.sectionTitle}>Ingrediente</Text>
          <Text style={styles.body}>{recipe.ingredients}</Text>
          <Text style={styles.sectionTitle}>Instrucțiuni</Text>
          <Text style={styles.body}>{recipe.instructions}</Text>

          <View style={styles.btnRow}>
            <Pressable
              style={[styles.btn, { backgroundColor: '#3b82f6' }]}
              onPress={() => setEditing(true)}
            >
              <Text style={styles.btnText}>Editează</Text>
            </Pressable>
            <Pressable
              style={[styles.btn, { backgroundColor: '#ef4444' }]}
              onPress={handleDelete}
            >
              <Text style={styles.btnText}>Șterge</Text>
            </Pressable>
          </View>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
    padding: 16,
  },
  center: {
    flex: 1,
    backgroundColor: '#020617',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    marginBottom: 12,
  },
  title: {
    color: '#f9fafb',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 16,
  },
  sectionTitle: {
    color: '#e5e7eb',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 12,
    marginBottom: 4,
  },
  body: {
    color: '#d1d5db',
    marginBottom: 8,
  },
  label: {
    color: '#d1d5db',
    marginTop: 8,
    marginBottom: 4,
  },
  input: {
    backgroundColor: '#111827',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    color: '#e5e7eb',
  },
  multiline: {
    height: 100,
    textAlignVertical: 'top',
  },
  saveBtn: {
    marginTop: 12,
    backgroundColor: '#bac522ff',
    borderRadius: 999,
    paddingVertical: 10,
    alignItems: 'center',
  },
  saveText: {
    color: 'white',
    fontWeight: '600',
  },
  btnRow: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 12,
  },
  btn: {
    flex: 1,
    borderRadius: 999,
    paddingVertical: 10,
    alignItems: 'center',
  },
  btnText: {
    color: 'white',
    fontWeight: '600',
  },
});
