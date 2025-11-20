import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";

const API = "https://www.themealdb.com/api/json/v1/1";

export default function ExploreScreen() {
  const [q, setQ] = useState("");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const fetchCategory = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API}/filter.php?c=Seafood`);
      const json = await res.json();
      setItems(json.meals || []);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  const search = async (text) => {
    setQ(text);
    if (text.length < 2) {
      fetchCategory();
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(
        `${API}/search.php?s=${encodeURIComponent(text)}`
      );
      const json = await res.json();
      setItems(json.meals || []);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategory();
  }, []);

  const renderItem = ({ item }) => (
    <Pressable
      style={s.card}
      onPress={() =>
        router.push({ pathname: "/recipe/[id]", params: { id: item.idMeal } })
      }
    >
      <Image source={{ uri: item.strMealThumb }} style={s.img} />
      <View style={{ padding: 12 }}>
        <Text style={s.title}>{item.strMeal}</Text>
      </View>
    </Pressable>
  );

  return (
    <View style={s.container}>
      <Text style={s.h1}>Discover Recipes</Text>
      <TextInput
        value={q}
        onChangeText={search}
        placeholder="Search for delicious recipes..."
        style={s.input}
      />
      {loading ? (
        <Text>Loading...</Text>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(i) => i.idMeal}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 40 }}
        />
      )}
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f7f7f7" },
  h1: { fontSize: 24, fontWeight: "700", marginBottom: 12 },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#fff",
    marginBottom: 12,
    borderRadius: 12,
    overflow: "hidden",
    elevation: 2,
  },
  img: { height: 160, width: "100%" },
  title: { fontSize: 18, fontWeight: "600" },
});
