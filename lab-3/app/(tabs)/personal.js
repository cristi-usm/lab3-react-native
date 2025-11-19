import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
} from 'react-native';
import { useState, useCallback } from 'react';
import { useRouter, useFocusEffect } from 'expo-router';
import { initDatabase, getAllRecipes } from '../../db';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PersonalRecipesScreen() {
  const [recipes, setRecipes] = useState([]);
  const router = useRouter();

  const loadRecipes = useCallback(() => {
    initDatabase();
    const rows = getAllRecipes();
    setRecipes(rows);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadRecipes();
    }, [loadRecipes])
  );

  const renderItem = ({ item }) => (
    <Pressable
      style={styles.card}
      onPress={() => router.push(`/personal/${item.id}`)}
    >
      <Text style={styles.title} numberOfLines={1}>
        {item.name}
      </Text>
      <Text style={styles.subtitle} numberOfLines={2}>
        {item.ingredients}
      </Text>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}> 
    <View style={styles.container}>
      <View className="headerRow" style={styles.headerRow}>
        <Text style={styles.screenTitle}>Rețetele mele</Text>
        <Pressable
          style={styles.addBtn}
          onPress={() => router.push('/personal/add')}
        >
          <Text style={styles.addBtnText}>+ Adaugă</Text>
        </Pressable>
      </View>

      {recipes.length === 0 ? (
        <Text style={styles.emptyText}>
          Nu ai încă rețete salvate. Apasă pe "Adaugă" pentru a introduce una.
        </Text>
      ) : (
        <FlatList
          data={recipes}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          contentContainerStyle={{ paddingVertical: 12 }}
        />
      )}
    </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
    padding: 16,
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#020617', 
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  screenTitle: {
    color: '#e5e7eb',
    fontSize: 22,
    fontWeight: '700',
  },
  addBtn: {
    backgroundColor: '#b6b90fff',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  addBtnText: {
    color: 'white',
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#111827',
    borderRadius: 12,
    padding: 12,
    marginTop: 12,
  },
  title: {
    color: '#f9fafb',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  subtitle: {
    color: '#9ca3af',
    fontSize: 13,
  },
  emptyText: {
    marginTop: 24,
    color: '#9ca3af',
  },
});
