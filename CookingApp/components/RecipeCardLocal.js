import { View, Text, Image, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function MyRecipeCard({ item }) {
  const image =
    item.image && item.image.trim() !== ""
      ? item.image
      : "https://thecrites.com/sites/all/modules/cookbook/theme/images/default-recipe-big.png";

  return (
    <Link
      href={{ pathname: "/myrecipes/[id]", params: { id: item.id } }}
      style={styles.container}
    >
      <View style={styles.card}>
        <Image source={{ uri: image }} style={styles.image} />

        <View style={styles.info}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.subtitle}>Rețetă personală</Text>
        </View>
      </View>
    </Link>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginVertical: 6,
    marginHorizontal: 4,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    padding: 6,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: "#f2f2f2",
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
  subtitle: {
    fontSize: 14,
    color: "#888",
    marginTop: 4,
  },
});
