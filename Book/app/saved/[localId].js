// app/saved/[localId].js
import React, { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { getRecipeById } from '../../lib/db';

export default function SavedDetails() {
  const { localId } = useLocalSearchParams();
  const [r, setR] = useState(null);

  useEffect(() => {
    getRecipeById(localId, (err, res) => { if (!err) setR(res); });
  }, [localId]);

  if (!r) return <View style={{ padding: 12 }}><Text>Se încarcă...</Text></View>;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{r.name}</Text>
      {r.image ? <Image source={{ uri: r.image }} style={styles.image} /> : null}
      <Text style={styles.section}>Ingrediente:</Text>
      {String(r.ingredients || '').split('\n').map((it, idx) => <Text key={idx}>{it}</Text>)}
      <Text style={styles.section}>Instrucțiuni:</Text>
      <Text>{r.instructions}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 8 },
  image: { width: '100%', height: 200, borderRadius: 8, marginBottom: 8 },
  section: { marginTop: 12, fontWeight: '700' },
});
