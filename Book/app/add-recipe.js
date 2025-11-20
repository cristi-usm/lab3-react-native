// app/add-recipe.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  ScrollView,
  Image,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { insertRecipe, initDB } from '../lib/db';

const DRAFT_KEY = '@recipe_draft_v1';

export default function AddRecipe() {
  const [name, setName] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [instructions, setInstructions] = useState('');
  const [imageUri, setImageUri] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    initDB();
    AsyncStorage.getItem(DRAFT_KEY).then(draft => {
      if (draft) {
        try {
          const obj = JSON.parse(draft);
          setName(obj.name || '');
          setIngredients(obj.ingredients || '');
          setInstructions(obj.instructions || '');
          setImageUri(obj.imageUri || '');
        } catch (e) {}
      }
    });
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      AsyncStorage.setItem(
        DRAFT_KEY,
        JSON.stringify({ name, ingredients, instructions, imageUri })
      ).catch(() => {});
    }, 700);
    return () => clearTimeout(t);
  }, [name, ingredients, instructions, imageUri]);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permisiune refuzată', 'Trebuie să permiți accesul la galerie.');
      return;
    }
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.7 });
    if (!res.canceled) setImageUri(res.assets?.[0]?.uri);
  };

  const validate = () => {
    if (!name.trim()) return 'Numele rețetei este obligatoriu.';
    if (!ingredients.trim()) return 'Adaugă ingrediente.';
    if (!instructions.trim()) return 'Adaugă instrucțiuni.';
    return null;
  };

  const onSave = () => {
    const err = validate();
    if (err) return Alert.alert('Eroare', err);

    setSaving(true);
    insertRecipe(
      { name: name.trim(), ingredients: ingredients.trim(), instructions: instructions.trim(), image: imageUri },
      (err) => {
        setSaving(false);
        if (err) return Alert.alert('Eroare la salvare', String(err));
        AsyncStorage.removeItem(DRAFT_KEY);
        Alert.alert('Succes', 'Rețeta a fost salvată!');
        setName(''); setIngredients(''); setInstructions(''); setImageUri('');
      }
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Nume rețetă</Text>
      <TextInput style={styles.input} placeholder="Ex: Supă de pui" value={name} onChangeText={setName} />

      <Text style={styles.label}>Ingrediente</Text>
      <TextInput style={[styles.input, { height: 100 }]} multiline placeholder="ex: 200g pui\n1 ceapă" value={ingredients} onChangeText={setIngredients} />

      <Text style={styles.label}>Instrucțiuni</Text>
      <TextInput style={[styles.input, { height: 140 }]} multiline placeholder="1. Taie... 2. Fierbe..." value={instructions} onChangeText={setInstructions} />

      <Text style={styles.label}>Imagine</Text>
      {imageUri ? <Image source={{ uri: imageUri }} style={styles.preview} /> : <Text style={{ color: '#999' }}>Fără imagine selectată</Text>}
      <Button title="Alege din galerie" onPress={pickImage} />

      {saving ? <ActivityIndicator size="large" /> : <Button title="Salvează rețeta" onPress={onSave} />}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  label: { fontWeight: '600', marginTop: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 8, marginTop: 6 },
  preview: { width: '100%', height: 200, borderRadius: 8, marginVertical: 8 },
});
