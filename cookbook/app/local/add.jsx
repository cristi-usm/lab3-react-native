import { useState } from 'react';
import {
  ScrollView,
  Text,
  TextInput,
  Pressable,
  Image,
  StyleSheet,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { insertRecipe } from '../../lib/db';
import { useRouter } from 'expo-router';

export default function AddLocalRecipeScreen() {
  const [name, setName] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [instructions, setInstructions] = useState('');
  const [imageUri, setImageUri] = useState(null);
  const router = useRouter();

  const pickImage = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Permisiune refuzată', 'Ai nevoie de acces la galerie.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
    });
    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const save = () => {
    if (!name || !ingredients || !instructions) {
      Alert.alert('Eroare', 'Completează toate câmpurile.');
      return;
    }
    insertRecipe({
      name,
      ingredients,
      instructions,
      imageUri,
    });
    Alert.alert('Succes', 'Rețeta a fost salvată!');
    router.push('./local');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text>Nume rețetă</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} />

      <Text>Ingrediente</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        value={ingredients}
        onChangeText={setIngredients}
        multiline
      />

      <Text>Instrucțiuni</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        value={instructions}
        onChangeText={setInstructions}
        multiline
      />

      <Pressable style={styles.button} onPress={pickImage}>
        <Text style={styles.buttonText}>Alege imagine din galerie</Text>
      </Pressable>

      {imageUri && <Image source={{ uri: imageUri }} style={styles.image} />}

      <Pressable style={[styles.button, { marginTop: 16 }]} onPress={save}>
        <Text style={styles.buttonText}>Salvează rețeta</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 8 },
  input: { borderWidth: 1, borderRadius: 8, padding: 8 },
  multiline: { minHeight: 80, textAlignVertical: 'top' },
  button: {
    padding: 12,
    backgroundColor: '#4caf50',
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  image: { width: '100%', height: 200, borderRadius: 10, marginTop: 8 },
});
