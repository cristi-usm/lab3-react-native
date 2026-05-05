import { useCallback, useState } from 'react';
import {
  View, Text, FlatList, Pressable, ImageBackground, StyleSheet,
} from 'react-native';
import { Link, useRouter, useFocusEffect } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { getAllRecipes } from '../../db';

export default function PersonalRecipesScreen() {
  const [recipes, setRecipes] = useState([]);
  const router = useRouter();

  useFocusEffect(
    useCallback(() => { setRecipes(getAllRecipes()); }, [])
  );

  return (
    <View style={styles.container}>
      {recipes.length === 0 ? (
        <View style={styles.emptyWrap}>
          <FontAwesome name="cutlery" size={56} color="#bbb" />
          <Text style={styles.emptyTitle}>Nu ai retete inca</Text>
          <Text style={styles.emptySub}>Apasa butonul + pentru a adauga prima reteta</Text>
        </View>
      ) : (
        <FlatList
          data={recipes}
          keyExtractor={(r) => String(r.id)}
          contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
          renderItem={({ item }) => (
            <Link href={`/personal/${item.id}`} asChild>
              <Pressable style={styles.card}>
                {item.image ? (
                  <ImageBackground
                    source={{ uri: item.image }}
                    style={styles.cardImage}
                    imageStyle={styles.cardImageRadius}
                  >
                    <View style={styles.cardOverlay}>
                      <Text style={styles.cardTitle} numberOfLines={2}>{item.name}</Text>
                    </View>
                  </ImageBackground>
                ) : (
                  <View style={[styles.cardImage, styles.fallback]}>
                    <Text style={{ fontSize: 48 }}>🍳</Text>
                    <Text style={styles.fallbackTitle}>{item.name}</Text>
                  </View>
                )}
              </Pressable>
            </Link>
          )}
        />
      )}

      <Pressable style={styles.fab} onPress={() => router.push('/personal/new')}>
        <FontAwesome name="plus" size={22} color="#fff" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fafafa' },
  emptyWrap: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 32, marginTop: -60 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: '#444', marginTop: 16 },
  emptySub: { fontSize: 14, color: '#888', marginTop: 6, textAlign: 'center' },
  card: {
    height: 200, marginBottom: 14, borderRadius: 16, overflow: 'hidden',
    elevation: 3, shadowColor: '#000', shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 }, shadowRadius: 4,
    backgroundColor: '#ffe0d0',
  },
  cardImage: { width: '100%', height: '100%', justifyContent: 'flex-end' },
  cardImageRadius: { borderRadius: 16 },
  cardOverlay: { padding: 16, backgroundColor: 'rgba(0,0,0,0.35)' },
  cardTitle: { color: '#fff', fontSize: 22, fontWeight: '800' },
  fallback: { justifyContent: 'center', alignItems: 'center', borderRadius: 16 },
  fallbackTitle: { fontSize: 18, fontWeight: '700', color: '#7a3a20', marginTop: 8 },
  fab: {
    position: 'absolute', right: 20, bottom: 24,
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: '#ff5252', alignItems: 'center', justifyContent: 'center',
    elevation: 6, shadowColor: '#000', shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 3 }, shadowRadius: 5,
  },
});
