import {
  View,
  Text,
  TextInput,
  Pressable,
  Image,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { insertRecipe } from '../../db';

const DRAFT_KEY = 'personal_recipe_draft';

export default function AddPersonalRecipeScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [instructions, setInstructions] = useState('');
  const [image, setImage] = useState('');

  useEffect(() => {
    const loadDraft = async () => {
      try {
        const json = await AsyncStorage.getItem(DRAFT_KEY);
        if (json) {
          const draft = JSON.parse(json);
          setName(draft.name || '');
          setIngredients(draft.ingredients || '');
          setInstructions(draft.instructions || '');
          setImage(draft.image || '');
        }
      } catch (e) {
        console.log(e);
      }
    };
    loadDraft();
  }, []);

  useEffect(() => {
    const saveDraft = async () => {
      try {
        const draft = { name, ingredients, instructions, image };
        await AsyncStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
      } catch (e) {
        console.log(e);
      }
    };
    saveDraft();
  }, [name, ingredients, instructions, image]);

  const pickImageFromGallery = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permisiune necesară', 'Ai nevoie de acces la galerie.');
      return;
    }

const result = await ImagePicker.launchImageLibraryAsync({
  mediaTypes: ImagePicker.MediaType.IMAGE,
  quality: 0.7,
});


    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSave = async () => {
    if (!name.trim() || !ingredients.trim() || !instructions.trim()) {
      Alert.alert('Eroare', 'Completează toate câmpurile obligatorii.');
      return;
    }

    try {
      const id = await insertRecipe(
        name.trim(),
        ingredients.trim(),
        instructions.trim(),
        image || null
      );

      await AsyncStorage.removeItem(DRAFT_KEY);

      Alert.alert('Succes', 'Rețeta a fost salvată.', [
        {
          text: 'OK',
          onPress: () => router.replace(`/personal/${id}`),
        },
      ]);
    } catch (e) {
      console.log(e);
      Alert.alert('Eroare', 'Nu s-a putut salva rețeta.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Adaugă o rețetă personală</Text>

      <Text style={styles.label}>Nume rețetă *</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Ex: Paste cu pui"
      />

      <Text style={styles.label}>Ingrediente *</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        value={ingredients}
        onChangeText={setIngredients}
        multiline
        placeholder="Scrie ingredientele, separate prin virgulă sau pe linii noi."
      />

      <Text style={styles.label}>Instrucțiuni *</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        value={instructions}
        onChangeText={setInstructions}
        multiline
        placeholder="Descrie pașii de preparare."
      />

      <Text style={styles.label}>Imagine (URL opțional)</Text>
      <TextInput
        style={styles.input}
        value={image}
        onChangeText={setImage}
        placeholder="https://exemplu.com/poza.jpg"
      />

      <Pressable style={styles.galleryBtn} onPress={pickImageFromGallery}>
        <Text style={styles.galleryBtnText}>Alege din galerie</Text>
      </Pressable>

      {image ? (
        <Image source={{ uri: image }} style={styles.imagePreview} />
      ) : null}

      <Pressable style={styles.saveBtn} onPress={handleSave}>
        <Text style={styles.saveBtnText}>Salvează rețeta</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
    padding: 16,
  },
  title: {
    color: '#e5e7eb',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 16,
  },
  label: {
    color: '#d1d5db',
    marginTop: 8,
    marginBottom: 4,
    fontWeight: '500',
  },
  input: {
    backgroundColor: '#d8d8d8ff',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    color: '#040b1aff',
  },
  multiline: {
    height: 100,
    textAlignVertical: 'top',
  },
  galleryBtn: {
    marginTop: 8,
    backgroundColor: '#1357c5ff',
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
  },
  galleryBtnText: {
    color: 'white',
    fontWeight: '600',
  },
  imagePreview: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginTop: 12,
  },
  saveBtn: {
    marginTop: 16,
    backgroundColor: '#bc452aff',
    borderRadius: 999,
    paddingVertical: 12,
    alignItems: 'center',
  },
  saveBtnText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 16,
  },
});
