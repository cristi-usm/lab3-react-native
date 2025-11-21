import { useState, useCallback } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { Link, useFocusEffect } from 'expo-router';
import { getAllRecipes } from '../../lib/db';

export default function LocalRecipesScreen() {
  const [recipes, setRecipes] = useState([]);

  const load = useCallback(() => {
    const all = getAllRecipes();
    setRecipes(all);
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  if (!recipes.length) {
    return (
      <View style={styles.container}>
        <Text>Nu ai nicio rețetă salvată.</Text>
        <Link href="/local/add" style={styles.link}>
          Adaugă una acum
        </Link>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={recipes}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <Link href={`./local/${item.id}`} asChild>
            <Pressable style={styles.item}>
              <Text style={styles.name}>{item.name}</Text>
            </Pressable>
          </Link>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  item: { paddingVertical: 12, borderBottomWidth: 1, borderColor: '#ddd' },
  name: { fontWeight: '600' },
  link: { marginTop: 8, color: 'blue' },
});
