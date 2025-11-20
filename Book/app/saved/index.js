// app/saved/index.js
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet, Alert } from 'react-native';
import { Link } from 'expo-router';
import { initDB, getAllRecipes, deleteRecipe } from '../../lib/db';

export default function SavedList() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    initDB();
    load();
  }, []);

  const load = () => {
    getAllRecipes((err, all) => { if (!err) setRecipes(all || []); });
  };

  const onDelete = (id) => {
    Alert.alert('Șterge', 'Ești sigur?', [
      { text: 'Anulează' },
      {
        text: 'Șterge',
        onPress: () => deleteRecipe(id, () => load()),
        style: 'destructive',
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Rețete personale</Text>
      <FlatList
        data={recipes}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.row}>
            {item.image ? <Image source={{ uri: item.image }} style={styles.thumb} /> : null}
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: '700' }}>{item.name}</Text>
              <Link href={`/saved/${item.id}`}><Text style={styles.link}>Vezi</Text></Link>
            </View>
            <TouchableOpacity onPress={() => onDelete(item.id)} style={{ padding: 8 }}>
              <Text style={{ color: 'red' }}>Șterge</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 8 },
  row: { flexDirection: 'row', padding: 8, borderWidth: 1, borderRadius: 8, marginVertical: 6, alignItems: 'center' },
  thumb: { width: 64, height: 64, borderRadius: 8, marginRight: 8 },
  link: { color: 'blue' },
});
