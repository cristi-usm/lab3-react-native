import { useEffect, useState, useCallback } from 'react';
import {
  View, Text, FlatList, TextInput, Pressable, StyleSheet,
  ActivityIndicator, ImageBackground,
} from 'react-native';
import { Link } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { searchMeals, listByCategory } from '../../api/mealdb';

export default function RecipesScreen() {
  const [query, setQuery] = useState('');
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = query.trim()
        ? await searchMeals(query.trim())
        : await listByCategory('Seafood');
      setMeals(data);
    } catch (e) {
      setError('Eroare la incarcare');
    } finally {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => { load(); }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={meals}
        keyExtractor={(m) => m.idMeal}
        contentContainerStyle={{ padding: 16, paddingBottom: 24 }}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View>
            <Text style={styles.h1}>Descopera retete</Text>
            <View style={styles.searchBox}>
              <FontAwesome name="search" size={16} color="#888" />
              <TextInput
                placeholder="Cauta retete delicioase..."
                placeholderTextColor="#888"
                value={query}
                onChangeText={(v) => { setQuery(v); }}
                onSubmitEditing={load}
                style={styles.searchInput}
                returnKeyType="search"
              />
            </View>
            {loading && <ActivityIndicator size="large" color="#ff5252" style={{ marginTop: 20 }} />}
            {error && <Text style={styles.error}>{error}</Text>}
          </View>
        }
        ListEmptyComponent={
          !loading ? <Text style={styles.empty}>Nu s-au gasit retete</Text> : null
        }
        renderItem={({ item }) => (
          <Link href={`/recipe/${item.idMeal}`} asChild>
            <Pressable style={styles.card}>
              <ImageBackground
                source={{ uri: item.strMealThumb }}
                style={styles.cardImage}
                imageStyle={styles.cardImageRadius}
              >
                <View style={styles.cardOverlay}>
                  <Text style={styles.cardTitle} numberOfLines={2}>{item.strMeal}</Text>
                  <View style={styles.chipsRow}>
                    {item.strCategory ? (
                      <View style={styles.chip}>
                        <Text style={styles.chipText}>{item.strCategory}</Text>
                      </View>
                    ) : null}
                    {item.strArea ? (
                      <View style={styles.chip}>
                        <FontAwesome name="map-marker" size={11} color="#fff" />
                        <Text style={styles.chipText}> {item.strArea}</Text>
                      </View>
                    ) : null}
                  </View>
                </View>
              </ImageBackground>
            </Pressable>
          </Link>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  h1: { fontSize: 24, fontWeight: '800', color: '#1a1a1a', marginTop: 4, marginBottom: 12 },
  searchBox: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#f1f1f3', borderRadius: 24, paddingHorizontal: 16, height: 44,
    marginBottom: 12,
  },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 15, color: '#222' },
  card: {
    height: 200, marginBottom: 14, borderRadius: 16, overflow: 'hidden',
    elevation: 3, shadowColor: '#000', shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 }, shadowRadius: 4,
    backgroundColor: '#eee',
  },
  cardImage: { width: '100%', height: '100%', justifyContent: 'flex-end' },
  cardImageRadius: { borderRadius: 16 },
  cardOverlay: {
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  cardTitle: { color: '#fff', fontSize: 22, fontWeight: '800' },
  chipsRow: { flexDirection: 'row', marginTop: 8 },
  chip: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, marginRight: 8,
  },
  chipText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  error: { color: 'red', textAlign: 'center', marginVertical: 8 },
  empty: { textAlign: 'center', color: '#999', marginTop: 40 },
});
