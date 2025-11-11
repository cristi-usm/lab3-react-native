import { View, Text, Image, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function RecipeCard({ item }) {

  return (
    <Link href={{ pathname: "/recipe/[id]", params: { id: item.idMeal } } } style={styles.container}>
      <View style={styles.card}>
        <Image source={{ uri: item.strMealThumb || "https://thecrites.com/sites/all/modules/cookbook/theme/images/default-recipe-big.png" }} style={styles.image} />
        <View style={styles.info}>
          <Text style={styles.name}>{item.strMeal}</Text>
          <Text style={styles.category}>{item.strCategory}</Text>
        </View>
      </View>
    </Link>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 6,
    marginHorizontal: 4,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    shadowColor: "#808080",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  info: {
    flex: 1,
    marginLeft: 12,
    justifyContent: "center",
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
  category: {
    fontSize: 14,
    color: "#888",
    marginTop: 4,
  },
});
