import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { initDb, listRecipes } from "../../lib/db";

export default function PersonalList() {
  const [items, setItems] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = router.addListener?.("focus", () => load());
    load();
    return () => {
      if (unsubscribe && typeof unsubscribe === "function") {
        unsubscribe();
      }
    };
  }, []);

  const load = async () => {
    await initDb();
    const rs = await listRecipes();
    setItems(rs);
  };

  const renderItem = ({ item }) => (
    <Pressable
      style={s.card}
      onPress={() =>
        router.push({ pathname: "/personal/[id]", params: { id: item.id } })
      }
    >
      {item.image ? (
        <Image source={{ uri: item.image }} style={s.img} />
      ) : (
        <View
          style={[
            s.img,
            {
              backgroundColor: "#eee",
              alignItems: "center",
              justifyContent: "center",
            },
          ]}
        >
          <Text>No Img</Text>
        </View>
      )}
      <View style={{ padding: 12 }}>
        <Text style={s.title}>{item.name}</Text>
        <Text style={{ color: "#666" }}>
          {item.category} • {item.area}
        </Text>
      </View>
    </Pressable>
  );

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Pressable style={s.add} onPress={() => router.push("/add")}>
        <Text style={{ color: "#fff", fontWeight: "700" }}>Add Recipe</Text>
      </Pressable>
      <FlatList
        data={items}
        keyExtractor={(i) => String(i.id)}
        renderItem={renderItem}
      />
    </View>
  );
}

const s = StyleSheet.create({
  add: {
    backgroundColor: "#ff6b00",
    padding: 12,
    borderRadius: 8,
    alignSelf: "flex-start",
    marginBottom: 12,
  },
  card: {
    backgroundColor: "#fff",
    marginBottom: 12,
    borderRadius: 12,
    overflow: "hidden",
    elevation: 2,
  },
  img: { height: 140, width: "100%" },
  title: { fontSize: 18, fontWeight: "700" },
});
