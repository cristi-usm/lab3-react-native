import { useState, useEffect } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { searchMeals } from "@src/services/api";
import SearchBar from "@components/SearchBar";
import RecipeCard from "@components/RecipeCard";

export default function Home() {
  const [query, setQuery] = useState("");
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);

  async function handleSearch() {
    try{
      setLoading(true);
      const results = await searchMeals(query || '');
      setMeals(results || []);
    } catch (error) {
      console.error(error);
      setMeals([]);
    } finally {
      setLoading(false);
    } 
  }

  useEffect(() => { 
    handleSearch(); 
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Caută rețete online</Text>
      <SearchBar query={query} setQuery={setQuery} handleSearch={handleSearch} placeholder={"Ex: pizza"}/>

      <Text style={styles.title}>Rețete populare</Text>
      {loading ? <Text>Loading...</Text> : 
        <FlatList
          data={meals}
          keyExtractor={(item) => item.idMeal}
          renderItem={({ item }) => <RecipeCard item={item} />}
        />
      }
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 16, 
    backgroundColor: "#fff" 
  },
  title: { 
    fontSize: 22, 
    fontWeight: "bold", 
    marginBottom: 10 
  },
});
