import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Link } from 'expo-router';
import { initDb } from '../lib/db';

export default function ExploreScreen() {
  const [query, setQuery] = useState('');
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    initDb();
    fetch('https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood')
      .then(r => r.json())
      .then(d => setMeals(d.meals ?? []))
      .catch(console.log);
  }, []);

  const searchMeals = () => {
    if (!query.trim()) return;
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
      .then(r => r.json())
      .then(d => setMeals(d.meals ?? []))
      .catch(console.log);
  };

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="Caută rețetă..."
          value={query}
          onChangeText={setQuery}
        />
        <Pressable style={styles.button} onPress={searchMeals}>
          <Text style={styles.buttonText}>Caută</Text>
        </Pressable>
      </View>

      <View style={styles.rowLinks}>
        <Link href="/local/add" style={styles.link}>
          + Adaugă rețetă proprie
        </Link>
        <Link href="./local" style={styles.link}>
          Rețete salvate
        </Link>
      </View>

      <FlatList
        data={meals}
        keyExtractor={item => item.idMeal}
        renderItem={({ item }) => (
          <Link href={`./meal/${item.idMeal}`} asChild>
            <Pressable style={styles.card}>
              <Image source={{ uri: item.strMealThumb }} style={styles.thumb} />
              <Text style={styles.title}>{item.strMeal}</Text>
            </Pressable>
          </Link>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  input: { flex: 1, borderWidth: 1, borderRadius: 8, padding: 8 },
  button: { padding: 10, backgroundColor: '#ff7043', borderRadius: 8 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  rowLinks: { flexDirection: 'row', justifyContent: 'space-between' },
  link: { color: 'blue' },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    gap: 8,
  },
  thumb: { width: 60, height: 60, borderRadius: 8 },
  title: { flexShrink: 1, fontWeight: '600' },
});
