import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { View, Text, Image, ScrollView, StyleSheet } from "react-native";
import { getRecipe } from "../../lib/db";

export default function PersonalDetails() {
  const { id } = useLocalSearchParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    (async () => {
      setItem(await getRecipe(id));
    })();
  }, [id]);

  if (!item)
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text>Loading...</Text>
      </View>
    );

  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16 }}>
      {item.image ? <Image source={{ uri: item.image }} style={s.img} /> : null}
      <Text style={s.title}>{item.name}</Text>
      {item.category || item.area ? (
        <Text style={s.meta}>
          {item.category} • {item.area}
        </Text>
      ) : null}
      <Text style={s.h2}>Ingredients</Text>
      {item.ingredients.map((ing, idx) => (
        <Text key={idx} style={s.li}>
          • {ing.name} {ing.amount ? `- ${ing.amount}` : ""}
        </Text>
      ))}
      <Text style={s.h2}>Instructions</Text>
      <Text style={s.p}>{item.instructions}</Text>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  img: { width: "100%", height: 220, borderRadius: 12 },
  title: { fontSize: 24, fontWeight: "800", marginTop: 12 },
  meta: { color: "#666", marginBottom: 12 },
  h2: { fontSize: 18, fontWeight: "700", marginTop: 12 },
  li: { marginVertical: 2 },
  p: { marginTop: 6, lineHeight: 20 },
});
