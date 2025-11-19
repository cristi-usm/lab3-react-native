import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  Image,
  ActivityIndicator,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

const CATEGORIES = [
  'Beef',
  'Chicken',
  'Dessert',
  'Pasta',
  'Seafood',
  'Vegetarian',
  'Breakfast',
];

export default function RecipesScreen() {
  const [query, setQuery] = useState('');
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [mode, setMode] = useState('category');
  const [selectedCategory, setSelectedCategory] = useState('Dessert');
  const router = useRouter();

  const loadCategory = async (category) => {
    try {
      setLoading(true);
      setError('');
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(
          category
        )}`
      );
      const data = await res.json();
      if (data.meals) {
        setMeals(data.meals);
        setMode('category');
      } else {
        setMeals([]);
        setError('Nu au fost găsite rețete pentru această categorie.');
      }
    } catch (e) {
      console.log(e);
      setError('A apărut o eroare la încărcarea categoriei.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategory(selectedCategory);
  }, []);

  const handleCategoryPress = (category) => {
    setSelectedCategory(category);
    setQuery('');
    loadCategory(category);
  };

  const handleSearch = async () => {
    if (!query.trim()) {
      setMode('category');
      loadCategory(selectedCategory);
      return;
    }

    try {
      setLoading(true);
      setError('');
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(
          query.trim()
        )}`
      );
      const data = await res.json();
      if (data.meals) {
        setMeals(data.meals);
        setMode('search');
      } else {
        setMeals([]);
        setMode('search');
        setError('Nu au fost găsite rețete.');
      }
    } catch (e) {
      console.log(e);
      setError('A apărut o eroare la căutare.');
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }) => (
    <Pressable
      style={styles.card}
      onPress={() => router.push(`/recipe/${item.idMeal}`)}
    >
      <Image source={{ uri: item.strMealThumb }} style={styles.image} />
      <View style={styles.cardContent}>
        <Text style={styles.title} numberOfLines={1}>
          {item.strMeal}
        </Text>

        {mode === 'search' && (item.strArea || item.strCategory) ? (
          <Text style={styles.category}>
            {item.strArea || 'Unknown'}{item.strCategory ? ` • ${item.strCategory}` : ''}
          </Text>
        ) : (
          <Text style={styles.category}>{selectedCategory}</Text>
        )}
      </View>
    </Pressable>
  );

  return <>
  <SafeAreaView style={styles.safeArea} edges={['top']}> 
    <View style={styles.container}>
      <Text style={styles.screenTitle}>Explorează rețete online</Text>

      <View style={styles.searchRow}>
        <TextInput
          style={styles.input}
          placeholder="Caută rețete după nume..."
          placeholderTextColor="#6b7280"
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={handleSearch}
        />
        <Pressable style={styles.searchBtn} onPress={handleSearch}>
          <Text style={styles.searchBtnText}>Caută</Text>
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScroll}
        contentContainerStyle={{ gap: 8 }}
      >
        {CATEGORIES.map((cat) => {
          const active = cat === selectedCategory && mode === 'category';
          return (
            <Pressable
              key={cat}
              style={[styles.chip, active && styles.chipActive]}
              onPress={() => handleCategoryPress(cat)}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
                {cat}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {mode === 'category' && (
        <Text style={styles.subtitle}>
          Rețete din categoria: <Text style={{ fontWeight: '700' }}>{selectedCategory}</Text>
        </Text>
      )}

      {loading && <ActivityIndicator />}

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <FlatList
        data={meals}
        keyExtractor={(item) => item.idMeal}
        renderItem={renderItem}
        contentContainerStyle={{ paddingVertical: 12 }}
      />
    </View>
    </SafeAreaView>
  </>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#0f172a',
  },
   safeArea: {
    flex: 1,
    backgroundColor: '#0f172a', 
  },
  screenTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
    color: '#e5e7eb',
  },
  searchRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  input: {
    flex: 1,
    backgroundColor: '#1f2937',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    color: '#e5e7eb',
  },
  searchBtn: {
    backgroundColor: '#7e1616ff',
    borderRadius: 8,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  searchBtnText: {
    color: 'white',
    fontWeight: '600',
  },
  categoryScroll: {
    marginTop: 8,
    marginBottom: 8,
    minHeight: '40'
    
  },
  chip: {
    borderRadius: 999,
    minHeight: 36,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#4b5563',
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: '#111827',   
  },
  chipActive: {
    backgroundColor: '#e0e383ff',
    borderColor: '#ffffffff',
  },
  chipText: {
    color: '#f9fafb',        
    fontSize: 14,
    fontWeight: '500',
    textAlignVertical: 'center',
    lineHeight: 18
  },
  chipTextActive: {
    color: '#0f172a',
    fontWeight: '700',
  },
  subtitle: {
    color: '#9ca3af',
    marginTop: 4,
    marginBottom: 4,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#111827',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 10,
  },
  image: {
    width: 90,
    height: 90,
  },
  cardContent: {
    flex: 1,
    padding: 8,
    justifyContent: 'center',
  },
  title: {
    color: '#f9fafb',
    fontSize: 16,
    fontWeight: '600',
  },
  category: {
    color: '#9ca3af',
    marginTop: 4,
  },
  errorText: {
    color: '#f97316',
    marginTop: 4,
  },
});
