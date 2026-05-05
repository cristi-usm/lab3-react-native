import { useState } from 'react';
import {
  View, Text, TextInput, Pressable, ScrollView, Image, StyleSheet, Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams, Stack } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { insertRecipe, updateRecipe, getRecipeById } from '../../db';

function parseIngredients(text) {
  if (!text) return [{ name: '', measure: '' }];
  return text.split('\n').filter(Boolean).map((line) => {
    const [name, ...rest] = line.split('|');
    return { name: (name || '').trim(), measure: (rest.join('|') || '').trim() };
  });
}
function stringifyIngredients(items) {
  return items
    .filter((i) => i.name.trim() || i.measure.trim())
    .map((i) => `${i.name.trim()}|${i.measure.trim()}`)
    .join('\n');
}

export default function NewRecipe() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const editId = params.editId ? Number(params.editId) : null;
  const initial = editId ? getRecipeById(editId) : null;

  const [name, setName] = useState(initial?.name || '');
  const [category, setCategory] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [ingredients, setIngredients] = useState(parseIngredients(initial?.ingredients));
  const [instructions, setInstructions] = useState(initial?.instructions || '');
  const [image, setImage] = useState(initial?.image || '');
  const [errors, setErrors] = useState({});

  const pickFromGallery = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Permisiune refuzata', 'Acorda acces la galerie.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.7,
    });
    if (!result.canceled && result.assets?.[0]) setImage(result.assets[0].uri);
  };

  const updateIngredient = (idx, field, val) =>
    setIngredients((p) => p.map((it, i) => (i === idx ? { ...it, [field]: val } : it)));
  const addIngredient = () => setIngredients((p) => [...p, { name: '', measure: '' }]);
  const removeIngredient = (idx) =>
    setIngredients((p) => (p.length > 1 ? p.filter((_, i) => i !== idx) : p));

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = 'Numele retetei este obligatoriu';
    else if (name.trim().length < 3) e.name = 'Numele trebuie sa aiba minim 3 caractere';
    if (!category.trim()) e.category = 'Categoria este obligatorie';
    if (!cuisine.trim()) e.cuisine = 'Bucataria este obligatorie';
    if (ingredients.filter((i) => i.name.trim()).length === 0)
      e.ingredients = 'Cel putin un ingredient este necesar';
    if (!instructions.trim()) e.instructions = 'Instructiunile sunt obligatorii';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const save = () => {
    if (!validate()) {
      Alert.alert('Eroare validare', 'Verifica toate campurile');
      return;
    }
    const data = {
      name: name.trim(),
      ingredients: stringifyIngredients(ingredients),
      instructions: instructions.trim(),
      image: image.trim() || null,
    };
    if (editId) updateRecipe({ id: editId, ...data });
    else insertRecipe(data);
    router.back();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
      <Stack.Screen options={{ title: editId ? 'Editeaza reteta' : 'Adauga reteta' }} />

      <Text style={styles.label}>Imagine reteta</Text>
      <Pressable style={styles.imagePicker} onPress={pickFromGallery}>
        {image ? (
          <Image source={{ uri: image }} style={styles.imagePreview} />
        ) : (
          <View style={styles.imagePlaceholder}>
            <FontAwesome name="camera" size={28} color="#999" />
            <Text style={styles.imagePlaceholderText}>Apasa pentru a alege imagine</Text>
          </View>
        )}
      </Pressable>
      <TextInput
        value={image}
        onChangeText={setImage}
        placeholder="Sau introdu URL-ul imaginii"
        placeholderTextColor="#aaa"
        style={[styles.input, { marginTop: 8 }]}
        autoCapitalize="none"
      />

      <Text style={styles.label}>Numele retetei</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Introdu numele retetei"
        placeholderTextColor="#aaa"
        style={[styles.input, errors.name && styles.inputError]}
      />
      {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}

      <Text style={styles.label}>Categorie</Text>
      <TextInput
        value={category}
        onChangeText={setCategory}
        placeholder="ex: Desert, Fel principal"
        placeholderTextColor="#aaa"
        style={[styles.input, errors.category && styles.inputError]}
      />
      {errors.category && <Text style={styles.errorText}>{errors.category}</Text>}

      <Text style={styles.label}>Bucatarie</Text>
      <TextInput
        value={cuisine}
        onChangeText={setCuisine}
        placeholder="ex: Italiana, Chinezeasca"
        placeholderTextColor="#aaa"
        style={[styles.input, errors.cuisine && styles.inputError]}
      />
      {errors.cuisine && <Text style={styles.errorText}>{errors.cuisine}</Text>}

      <View style={styles.ingHeader}>
        <Text style={styles.label}>Ingrediente</Text>
        <Pressable style={styles.addIngBtn} onPress={addIngredient}>
          <Text style={styles.addIngText}>Adauga</Text>
        </Pressable>
      </View>
      {ingredients.map((ing, idx) => (
        <View key={idx} style={styles.ingRow}>
          <TextInput
            value={ing.name}
            onChangeText={(v) => updateIngredient(idx, 'name', v)}
            placeholder="Ingredient"
            placeholderTextColor="#aaa"
            style={[
              styles.input,
              { flex: 2, marginRight: 8 },
              errors.ingredients && styles.inputError,
            ]}
          />
          <TextInput
            value={ing.measure}
            onChangeText={(v) => updateIngredient(idx, 'measure', v)}
            placeholder="Cantitate"
            placeholderTextColor="#aaa"
            style={[styles.input, { flex: 1 }, errors.ingredients && styles.inputError]}
          />
          {ingredients.length > 1 && (
            <Pressable style={styles.removeBtn} onPress={() => removeIngredient(idx)}>
              <FontAwesome name="times" size={16} color="#e74c3c" />
            </Pressable>
          )}
        </View>
      ))}
      {errors.ingredients && <Text style={styles.errorText}>{errors.ingredients}</Text>}

      <Text style={styles.label}>Instructiuni</Text>
      <TextInput
        value={instructions}
        onChangeText={setInstructions}
        placeholder="Introdu instructiunile de preparare..."
        placeholderTextColor="#aaa"
        multiline
        numberOfLines={6}
        style={[styles.input, styles.multiline, errors.instructions && styles.inputError]}
      />
      {errors.instructions && <Text style={styles.errorText}>{errors.instructions}</Text>}

      <Pressable style={styles.saveBtn} onPress={save}>
        <Text style={styles.saveBtnText}>{editId ? 'Actualizeaza' : 'Salveaza reteta'}</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  label: { fontSize: 14, fontWeight: '700', color: '#1a1a1a', marginTop: 16, marginBottom: 8 },
  imagePicker: {
    height: 160, borderRadius: 8, backgroundColor: '#f1f1f3',
    overflow: 'hidden', borderWidth: 1, borderColor: '#e0e0e0',
  },
  imagePreview: { width: '100%', height: '100%' },
  imagePlaceholder: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  imagePlaceholderText: { color: '#888', marginTop: 8, fontSize: 14 },
  input: {
    backgroundColor: '#fff', borderWidth: 1, borderColor: '#e0e0e0',
    borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, fontSize: 15, color: '#222',
  },
  multiline: { height: 120, textAlignVertical: 'top' },
  inputError: { borderColor: '#e74c3c' },
  errorText: { color: '#e74c3c', fontSize: 12, marginTop: 4 },
  ingHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  addIngBtn: {
    backgroundColor: '#ff7043', paddingHorizontal: 18, paddingVertical: 8,
    borderRadius: 6, marginTop: 16,
  },
  addIngText: { color: '#fff', fontWeight: '700' },
  ingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  removeBtn: { marginLeft: 8, padding: 8 },
  saveBtn: {
    marginTop: 24, backgroundColor: '#ff5252', paddingVertical: 14,
    borderRadius: 10, alignItems: 'center',
  },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
